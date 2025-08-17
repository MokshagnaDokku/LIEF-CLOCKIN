// app/components/ClientMap.jsx
"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function ClientMap({ center = [51.505, -0.09], zoom = 13 }) {
  // optional: fix default marker icons in Next.js
  useEffect(() => {
    (async () => {
      const L = await import("leaflet");
      const iconRetina = (await import("leaflet/dist/images/marker-icon-2x.png")).default;
      const icon = (await import("leaflet/dist/images/marker-icon.png")).default;
      const shadow = (await import("leaflet/dist/images/marker-shadow.png")).default;

      L.Icon.Default.mergeOptions({
        iconRetinaUrl: iconRetina,
        iconUrl: icon,
        shadowUrl: shadow,
      });
    })();
  }, []);

  return (
    <div style={{ height: "70vh", width: "100%" }}>
      <MapContainer center={center} zoom={zoom} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={center}>
          <Popup>Location center</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

