"use client";

import Link from "next/link";

export default function ManagerPage() {
  return (
    <main style={{ padding: "20px" }}>
      <h1>Manager Dashboard</h1>
      <ul>
        <li>
          <Link href="/manager/locations">Manage Locations</Link>
        </li>
        <li>
          <Link href="/api/manager/clocked-in">View Clocked In Users (JSON)</Link>
        </li>
      </ul>
    </main>
  );
}
