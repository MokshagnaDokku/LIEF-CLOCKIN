"use client";

import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Circle, useMap, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility";

export default function LocationsPage() {
  const [locations, setLocations] = useState([]);
  const [form, setForm] = useState({ name: "", lat: "", lng: "", radiusKm: "" });
  const [marker, setMarker] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [mapRef, setMapRef] = useState(null);

  // Fetch existing locations
  useEffect(() => {
    fetch("/api/manager/locations")
      .then((res) => res.json())
      .then(setLocations);
  }, []);

  // Map click handler
  function LocationMarker() {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        setMarker([lat, lng]);
        setForm({ ...form, lat: lat.toFixed(6), lng: lng.toFixed(6) });
      },
    });
    return marker === null ? null : <Marker position={marker}></Marker>;
  }

  // Add or update location
  async function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      name: form.name,
      lat: parseFloat(form.lat),
      lng: parseFloat(form.lng),
      radiusKm: parseFloat(form.radiusKm),
    };

    if (editingId) {
      const resp = await fetch(`/api/manager/locations/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const updatedLoc = await resp.json();
      setLocations(locations.map((loc) => (loc.id === editingId ? updatedLoc : loc)));
      setEditingId(null);
    } else {
      const resp = await fetch("/api/manager/locations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const newLoc = await resp.json();
      setLocations([...locations, newLoc]);
    }

    setForm({ name: "", lat: "", lng: "", radiusKm: "" });
    setMarker(null);
  }

  // Edit location and center map
  function handleEdit(loc) {
    setForm({
      name: loc.name,
      lat: loc.lat.toFixed(6),
      lng: loc.lng.toFixed(6),
      radiusKm: loc.radiusKm.toString(),
    });
    setMarker([loc.lat, loc.lng]);
    setEditingId(loc.id);

    if (mapRef) {
      mapRef.setView([loc.lat, loc.lng], 12); // zoom to 12
    }
  }

  // Delete location
  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this location?")) return;

    await fetch(`/api/manager/locations/${id}`, { method: "DELETE" });
    setLocations(locations.filter((loc) => loc.id !== id));

    if (editingId === id) {
      setEditingId(null);
      setForm({ name: "", lat: "", lng: "", radiusKm: "" });
      setMarker(null);
    }
  }

  return (
    <main style={{ padding: "20px" }}>
      <h1>Manage Locations (with Map + Radius)</h1>

      {/* Map */}
      <MapContainer
        center={[20.5937, 78.9629]}
        zoom={5}
        style={{ height: "400px", width: "100%", marginBottom: "20px" }}
        whenCreated={setMapRef} // capture map instance
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <LocationMarker />

        {locations.map((loc) => (
          <div key={loc.id}>
            <Marker position={[loc.lat, loc.lng]} />
            <Circle
              center={[loc.lat, loc.lng]}
              radius={loc.radiusKm * 1000}
              color="blue"
              fillColor="blue"
              fillOpacity={0.2}
            />
          </div>
        ))}
      </MapContainer>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Latitude"
          value={form.lat}
          onChange={(e) => setForm({ ...form, lat: e.target.value })}
        />
        <input
          placeholder="Longitude"
          value={form.lng}
          onChange={(e) => setForm({ ...form, lng: e.target.value })}
        />
        <input
          placeholder="Radius (km)"
          value={form.radiusKm}
          onChange={(e) => setForm({ ...form, radiusKm: e.target.value })}
        />
        <button type="submit">{editingId ? "Update Location" : "Add Location"}</button>
      </form>

      <h2>Saved Locations</h2>
      <ul>
        {locations.map((loc) => (
          <li key={loc.id}>
            {loc.name} — ({loc.lat}, {loc.lng}) radius: {loc.radiusKm} km{" "}
            <button onClick={() => handleEdit(loc)}>Edit</button>{" "}
            <button onClick={() => handleDelete(loc.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
