"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ManagerDashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const resp = await fetch("/api/manager/clocked-in");
      const json = await resp.json();
      setData(json);
    }
    fetchData();
  }, []);

  return (
    <main style={{ padding: "20px" }}>
      <h1>Manager Dashboard</h1>

      <h2>Currently Clocked In</h2>
      <ul>
        {data.map((shift) => (
          <li key={shift.id}>
            {shift.user.name} — clocked in at{" "}
            {new Date(shift.clockInAt).toLocaleTimeString()}
          </li>
        ))}
      </ul>

      <br />

      {/* 🔗 New Link to Manage Locations */}
      <Link href="/manager/locations">Manage Locations</Link>
    </main>
  );
}
