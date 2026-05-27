import React from "react";

export default function Sidebar({ activePage, setActivePage }) {
  const menuItems = [
    { id: "newform", icon: "📝", label: "New Request" },
    { id: "myrequests", icon: "📋", label: "My Requests" },
  ];

  return (
    <div style={{ width: "240px", backgroundColor: "#1e3a8a", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "24px", borderBottom: "1px solid #1e40af" }}>
        <h2 style={{ margin: 0, color: "white", fontSize: "20px", fontWeight: "bold" }}>GABRIEL</h2>
        <p style={{ margin: "4px 0 0", color: "#93c5fd", fontSize: "12px" }}>R&D, Pune</p>
      </div>
      <nav style={{ padding: "16px", flex: 1 }}>
        {menuItems.map((item) => (
          <button key={item.id} onClick={() => setActivePage(item.id)} style={{
            width: "100%", display: "flex", alignItems: "center", gap: "12px",
            padding: "12px 16px", borderRadius: "8px", border: "none", cursor: "pointer",
            marginBottom: "8px",
            backgroundColor: activePage === item.id ? "white" : "transparent",
            color: activePage === item.id ? "#1e3a8a" : "#bfdbfe",
            fontWeight: activePage === item.id ? "bold" : "normal",
            fontSize: "14px", textAlign: "left",
          }}>
            <span style={{ fontSize: "18px" }}>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      <div style={{ padding: "16px", borderTop: "1px solid #1e40af", textAlign: "center" }}>
        <p style={{ margin: 0, color: "#60a5fa", fontSize: "12px" }}>Design Team Portal</p>
      </div>
    </div>
  );
}