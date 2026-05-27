import React, { useState } from "react";

function HodDashboard() {
  const [requests, setRequests] = useState([
    {
      id: 1, reqNo: "TR-101-DR-2026", partName: "Shock Absorber",
      designerName: "Rahul", dept: "R&D", targetDate: "2026-06-01",
      productStage: "Prototype", typeOfTest: "Performance",
      testName: "Endurance Test", testSpec: "GIL-2026-001",
      hodApproval: "PENDING", status: "PENDING HOD",
    },
    {
      id: 2, reqNo: "TR-102-DR-2026", partName: "Spring",
      designerName: "Priya", dept: "R&D", targetDate: "2026-06-05",
      productStage: "OTS", typeOfTest: "Durability",
      testName: "Load Test", testSpec: "GIL-2026-002",
      hodApproval: "PENDING", status: "PENDING HOD",
    },
  ]);

  const [selected, setSelected] = useState(null);

  const approve = (id) => {
    setRequests(requests.map((r) =>
      r.id === id ? { ...r, hodApproval: "APPROVED", status: "PENDING TESTING" } : r
    ));
    setSelected(null);
  };

  const reject = (id) => {
    setRequests(requests.map((r) =>
      r.id === id ? { ...r, hodApproval: "REJECTED", status: "REJECTED" } : r
    ));
    setSelected(null);
  };

  const statusColor = (s) => {
    if (s === "APPROVED") return { backgroundColor: "#d1fae5", color: "#065f46" };
    if (s === "REJECTED") return { backgroundColor: "#fee2e2", color: "#991b1b" };
    return { backgroundColor: "#fef9c3", color: "#854d0e" };
  };

  const pending = requests.filter(r => r.hodApproval === "PENDING");
  const done = requests.filter(r => r.hodApproval !== "PENDING");

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ backgroundColor: "white", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", overflow: "hidden", marginBottom: "24px" }}>
        <div style={{ backgroundColor: "#0369a1", color: "white", padding: "24px" }}>
          <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "bold" }}>HOD DASHBOARD</h2>
          <p style={{ margin: "4px 0 0", color: "#bae6fd", fontSize: "13px" }}>Review and approve test requests from designers</p>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", padding: "24px" }}>
          {[
            { label: "Total", value: requests.length, color: "#2563eb" },
            { label: "Pending", value: pending.length, color: "#d97706" },
            { label: "Approved", value: requests.filter(r => r.hodApproval === "APPROVED").length, color: "#16a34a" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center", padding: "16px", backgroundColor: "#f9fafb", borderRadius: "8px" }}>
              <p style={{ margin: 0, fontSize: "32px", fontWeight: "bold", color: s.color }}>{s.value}</p>
              <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#6b7280" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pending Requests */}
      {pending.length > 0 && (
        <div style={{ backgroundColor: "white", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", overflow: "hidden", marginBottom: "24px" }}>
          <div style={{ padding: "16px 24px", borderBottom: "1px solid #e5e7eb" }}>
            <h3 style={{ margin: 0, color: "#1f2937" }}>⏳ Pending Approval</h3>
          </div>
          {pending.map((r) => (
            <div key={r.id}>
              <div onClick={() => setSelected(selected === r.id ? null : r.id)}
                style={{ padding: "16px 24px", borderBottom: "1px solid #f3f4f6", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
                    <span style={{ fontWeight: "bold", color: "#1e3a8a", fontFamily: "monospace" }}>{r.reqNo}</span>
                    <span style={{ fontWeight: "600", color: "#1f2937" }}>{r.partName}</span>
                    <span style={{ ...statusColor(r.hodApproval), padding: "2px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" }}>{r.hodApproval}</span>
                  </div>
                  <div style={{ fontSize: "13px", color: "#6b7280", display: "flex", gap: "16px" }}>
                    <span>👤 {r.designerName}</span>
                    <span>🏢 {r.dept}</span>
                    <span>📅 {r.targetDate}</span>
                    <span>🧪 {r.typeOfTest}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button onClick={(e) => { e.stopPropagation(); approve(r.id); }} style={{
                    backgroundColor: "#16a34a", color: "white", padding: "8px 16px",
                    borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "bold", fontSize: "13px"
                  }}>✅ Approve</button>
                  <button onClick={(e) => { e.stopPropagation(); reject(r.id); }} style={{
                    backgroundColor: "#dc2626", color: "white", padding: "8px 16px",
                    borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "bold", fontSize: "13px"
                  }}>❌ Reject</button>
                </div>
              </div>

              {/* Expanded Details */}
              {selected === r.id && (
                <div style={{ backgroundColor: "#eff6ff", padding: "16px 24px", borderBottom: "1px solid #e5e7eb" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", fontSize: "13px" }}>
                    <div><span style={{ fontWeight: "600", color: "#4b5563" }}>Product Stage: </span>{r.productStage}</div>
                    <div><span style={{ fontWeight: "600", color: "#4b5563" }}>Test Name: </span>{r.testName}</div>
                    <div><span style={{ fontWeight: "600", color: "#4b5563" }}>Test Spec: </span>{r.testSpec}</div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Completed */}
      {done.length > 0 && (
        <div style={{ backgroundColor: "white", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", overflow: "hidden" }}>
          <div style={{ padding: "16px 24px", borderBottom: "1px solid #e5e7eb" }}>
            <h3 style={{ margin: 0, color: "#1f2937" }}>✅ Completed</h3>
          </div>
          {done.map((r) => (
            <div key={r.id} style={{ padding: "16px 24px", borderBottom: "1px solid #f3f4f6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
                  <span style={{ fontWeight: "bold", color: "#1e3a8a", fontFamily: "monospace" }}>{r.reqNo}</span>
                  <span style={{ fontWeight: "600", color: "#1f2937" }}>{r.partName}</span>
                  <span style={{ ...statusColor(r.hodApproval), padding: "2px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" }}>{r.hodApproval}</span>
                </div>
                <div style={{ fontSize: "13px", color: "#6b7280", display: "flex", gap: "16px" }}>
                  <span>👤 {r.designerName}</span>
                  <span>🏢 {r.dept}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default HodDashboard;