"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import Link from "next/link";

export default function Home() {
  const { user, error, isLoading } = useUser();

  // Function for Clock In
  async function handleClockIn() {
    if (!navigator.geolocation) return alert("GPS not available");

    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;

      try {
        const resp = await fetch("/api/clockin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lat,
            lng,
            locationId: 1, // For now, use 1 (you can change later)
            note: "Arrived",
          }),
        });

        const data = await resp.json();
        if (!resp.ok) {
          alert("Error: " + data.error);
        } else {
          alert("Clocked in successfully!");
        }
      } catch (err) {
        alert("Error connecting to server");
      }
    });
  }

  // Function for Clock Out
  async function handleClockOut() {
    if (!navigator.geolocation) return alert("GPS not available");

    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;

      try {
        const resp = await fetch("/api/clockout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lat,
            lng,
            note: "Leaving",
          }),
        });

        const data = await resp.json();
        if (!resp.ok) {
          alert("Error: " + data.error);
        } else {
          alert("Clocked out successfully!");
        }
      } catch (err) {
        alert("Error connecting to server");
      }
    });
  }

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <main style={{ padding: "20px" }}>
      {!user ? (
        <a href="/api/auth/login">Login</a>
      ) : (
        <>
          <p>Welcome, {user.name}</p>
          <button onClick={handleClockIn}>Clock In</button>
          <button onClick={handleClockOut}>Clock Out</button>
          <br /><br />
          <Link href="/manager">Go to Manager Dashboard</Link>
          <br /><br />
          <a href="/api/auth/logout">Logout</a>
        </>
      )}
    </main>
  );
}
