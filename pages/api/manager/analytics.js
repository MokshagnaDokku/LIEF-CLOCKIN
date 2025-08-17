import prisma from '../../../lib/prisma';

export default async function handler(req, res) {
  try {
    // Get all shifts with clockOut filled
    const shifts = await prisma.shift.findMany({
      where: { clockOutAt: { not: null } },
      include: { user: true }
    });

    // Group by day
    const byDay = {};
    const byUser = {};

    shifts.forEach((s) => {
      const day = s.clockInAt.toISOString().split('T')[0];
      const hours = (s.clockOutAt - s.clockInAt) / (1000 * 60 * 60);

      // 1. avg hours per day
      if (!byDay[day]) byDay[day] = [];
      byDay[day].push(hours);

      // 2. total hours per user (last 7 days)
      const userName = s.user.name || s.user.email;
      if (!byUser[userName]) byUser[userName] = 0;
      byUser[userName] += hours;
    });

    const avgHoursPerDay = Object.entries(byDay).map(([day, arr]) => ({
      day,
      avg: arr.reduce((a, b) => a + b, 0) / arr.length,
      count: arr.length,
    }));

    res.json({
      avgHoursPerDay,
      totalHoursByUser: byUser
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Analytics failed' });
  }
}
