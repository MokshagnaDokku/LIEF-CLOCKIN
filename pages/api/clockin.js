import { getSession } from "@auth0/nextjs-auth0";
import prisma from "../../lib/prisma";
import { haversineDistance } from "../../lib/distance";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const session = await getSession(req, res);
  if (!session) return res.status(401).json({ error: "Not logged in" });

  const { lat, lng, note, locationId } = req.body;

  // 1. Find location
  const location = await prisma.location.findUnique({
    where: { id: Number(locationId) },
  });
  if (!location) return res.status(400).json({ error: "Location not found" });

  // 2. Check if inside perimeter
  const distance = haversineDistance(lat, lng, location.lat, location.lng);
  if (distance > location.radiusKm) {
    return res.status(403).json({ error: "Outside perimeter", distance });
  }

  // 3. Ensure user exists in DB
  let user = await prisma.user.findUnique({
    where: { auth0Id: session.user.sub },
  });
  if (!user) {
    user = await prisma.user.create({
      data: {
        auth0Id: session.user.sub,
        name: session.user.name,
        email: session.user.email,
      },
    });
  }

  // 4. Create new shift (clock in)
  const shift = await prisma.shift.create({
    data: {
      userId: user.id,
      clockInAt: new Date(),
      clockInLat: lat,
      clockInLng: lng,
      clockInNote: note || "",
    },
  });

  res.json({ ok: true, shift });
}
