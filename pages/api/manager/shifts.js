import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
  const shifts = await prisma.shift.findMany({
    orderBy: { clockInAt: "desc" },
    include: { user: true },
  });

  res.json(shifts);
}
