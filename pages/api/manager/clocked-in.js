import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
  const shifts = await prisma.shift.findMany({
    where: { clockOutAt: null }, // still active
    include: { user: true },
  });

  res.json(shifts);
}
