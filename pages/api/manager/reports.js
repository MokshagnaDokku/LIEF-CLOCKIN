import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
  // Get all shifts that have clock-out times
  const shifts = await prisma.shift.findMany({
    where: { clockOutAt: { not: null } },
    include: { user: true },
  });

  // Prepare stats
  const dayStats = {}; // date -> [hours]
  const staffStats = {}; // user -> total hours

  shifts.forEach((s) => {
    const inTime = new Date(s.clockInAt);
    const outTime = new Date(s.clockOutAt);
    const hours = (outTime - inTime) / (1000 * 60 * 60);

    const dateKey = inTime.toISOString().split("T")[0];
    if (!dayStats[dateKey]) dayStats[dateKey] = [];
    dayStats[dateKey].push(hours);

    const userKey = s.user.name || s.user.email;
    if (!staffStats[userKey]) staffStats[userKey] = 0;
    staffStats[userKey] += hours;
  });

  // Average hours per day
  const avgHoursPerDay = Object.entries(dayStats).map(([day, hours]) => ({
    day,
    avg: hours.reduce((a, b) => a + b, 0) / hours.length,
    count: hours.length,
  }));

  res.json({ avgHoursPerDay, staffStats });
}
