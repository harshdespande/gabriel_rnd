import React from "react";

export default function Login({ onLogin }) {
  return (
    <div style={{
      minHeight: "100vh", backgroundColor: "#1e3a8a",
      display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      <div style={{
        backgroundColor: "white", borderRadius: "16px",
        padding: "48px", textAlign: "center", width: "420px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
      }}>
        {/* Logo */}
        <div style={{ marginBottom: "8px" }}>
          <h1 style={{ margin: 0, fontSize: "32px", fontWeight: "bold", color: "#1e3a8a" }}>
            GABRIEL
          </h1>
          <p style={{ margin: "4px 0 0", color: "#6b7280", fontSize: "14px" }}>
            India Limited — R&D Department, Pune
          </p>
        </div>

        <div style={{ borderTop: "1px solid #e5e7eb", margin: "24px 0" }} />

        <h2 style={{ margin: "0 0 8px", fontSize: "20px", color: "#1f2937" }}>
          Test Request System
        </h2>
        <p style={{ margin: "0 0 32px", color: "#6b7280", fontSize: "14px" }}>
          Select your role to continue
        </p>

        {/* Role Buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <button
            onClick={() => onLogin("designer")}
            style={{
              padding: "14px", borderRadius: "10px", border: "none",
              backgroundColor: "#1e3a8a", color: "white",
              fontSize: "16px", fontWeight: "bold", cursor: "pointer",
            }}
          >
            📝 Designer
          </button>
          <button
            onClick={() => onLogin("hod")}
            style={{
              padding: "14px", borderRadius: "10px", border: "none",
              backgroundColor: "#0369a1", color: "white",
              fontSize: "16px", fontWeight: "bold", cursor: "pointer",
            }}
          >
            👨‍💼 HOD
          </button>
          <button
            onClick={() => onLogin("testing")}
            style={{
              padding: "14px", borderRadius: "10px", border: "none",
              backgroundColor: "#b45309", color: "white",
              fontSize: "16px", fontWeight: "bold", cursor: "pointer",
            }}
          >
            🔬 Testing Head
          </button>
        </div>

        <p style={{ margin: "24px 0 0", color: "#9ca3af", fontSize: "12px" }}>
          Gabriel India Limited © 2026
        </p>
      </div>
    </div>
  );
}