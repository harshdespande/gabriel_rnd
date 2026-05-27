import React from "react";
import Sidebar from "./Sidebar";

export default function Layout({ children, activePage, setActivePage }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f3f4f6" }}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ backgroundColor: "white", padding: "16px 24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "18px", fontWeight: "bold", color: "#1e3a8a" }}>GABRIEL INDIA LIMITED</h1>
            <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>R&D Department, Pune</p>
          </div>
          <div style={{ backgroundColor: "#1e3a8a", color: "white", padding: "6px 16px", borderRadius: "20px", fontSize: "14px" }}>
            Design Team
          </div>
        </div>
        <div style={{ padding: "24px", flex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  );
}