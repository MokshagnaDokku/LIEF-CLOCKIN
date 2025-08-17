// pages/api/clockout.js
import { getSession } from '@auth0/nextjs-auth0';
import prisma from '../../lib/prisma';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const session = await getSession(req, res);

  if (!session) return res.status(401).json({ error: 'Not logged in' });

  const { lat, lng, note } = req.body;

  // find user in DB
  let user = await prisma.user.findUnique({
    where: { auth0Id: session.user.sub },
  });
  if (!user) {
    return res.status(400).json({ error: 'User not found' });
  }

  // find the latest open shift (no clockOutAt yet)
  const openShift = await prisma.shift.findFirst({
    where: { userId: user.id, clockOutAt: null },
    orderBy: { clockInAt: 'desc' },
  });

  if (!openShift) {
    return res.status(400).json({ error: 'No open shift to clock out from' });
  }

  // update shift with clock-out time + coords
  const updatedShift = await prisma.shift.update({
    where: { id: openShift.id },
    data: {
      clockOutAt: new Date(),
      clockOutLat: lat,
      clockOutLng: lng,
      clockOutNote: note || '',
    },
  });

  res.json({ ok: true, shift: updatedShift });
}
if (!session || !session.user) {
  return res.status(401).json({ error: 'Not logged in' });
}
