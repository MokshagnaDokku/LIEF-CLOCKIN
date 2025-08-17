import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
  if (req.method === "POST") {
    // Create new location
    const { name, lat, lng, radiusKm } = req.body;

    const location = await prisma.location.create({
      data: { name, lat, lng, radiusKm },
    });

    return res.json(location);
  }

  if (req.method === "GET") {
    // Get all locations
    const locations = await prisma.location.findMany();
    return res.json(locations);
  }

  res.status(405).json({ error: "Method not allowed" });
}
