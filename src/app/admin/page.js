"use client";

import { useAuth } from "../../context/AuthContext";

export default function AdminPage() {
  const { user } = useAuth();

  // ✅ Prevent crash during hydration
  if (!user) {
    return <p style={{ padding: "2rem" }}>Loading admin...</p>;
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Admin Panel</h1>
      <p>Welcome Admin: {user.email}</p>
    </div>
  );
}
