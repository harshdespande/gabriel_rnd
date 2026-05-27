import React, { useState } from "react";

function TestingDashboard() {
  const [requests, setRequests] = useState([
    {
      id: 1, reqNo: "TR-101-DR-2026", partName: "Shock Absorber",
      designerName: "Rahul", dept: "R&D", targetDate: "2026-06-01",
      productStage: "Prototype", typeOfTest: "Performance",
      testName: "Endurance Test", testSpec: "GIL-2026-001",
      testingApproval: "PENDING", status: "PENDING TESTING",
    },
  ]);

  const [selected, setSelected] = useState(null);
  const [comment, setComment] = useState("");

  const accept = (id) => {
    setRequests(requests.map((r) =>
      r.id === id ? { ...r, testingApproval: "ACCEPTED", status: "ACCEPTED" } : r
    ));
    setSelected(null);
  };

  const sendBack = (id) => {
    if (!comment.trim()) { alert("Please write a comment!"); return; }
    setRequests(requests.map((r) =>
      r.id === id ? { ...r, testingApproval: "SENT BACK", status: "SENT BACK", comments: comment } : r
    ));
    setComment("");
    setSelected(null);
  };

  const statusColor = (s) => {
    if (s === "ACCEPTED") return { backgroundColor: "#d1fae5", color: "#065f46" };
    if (s === "SENT BACK") return { backgroundColor: "#fee2e2", color: "#991b1b" };
    return { backgroundColor: "#fef9c3", color: "#854d0e" };
  };

  const pending = requests.filter(r => r.testingApproval === "PENDING");
  const done = requests.filter(r => r.testingApproval !== "PENDING");

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ backgroundColor: "white", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", overflow: "hidden", marginBottom: "24px" }}>
        <div style={{ backgroundColor: "#b45309", color: "white", padding: "24px" }}>
          <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "bold" }}>TESTING HEAD DASHBOARD</h2>
          <p style={{ margin: "4px 0 0", color: "#fde68a", fontSize: "13px" }}>Review and process test requests approved by HOD</p>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", padding: "24px" }}>
          {[
            { label: "Total", value: requests.length, color: "#2563eb" },
            { label: "Pending", value: pending.length, color: "#d97706" },
            { label: "Accepted", value: requests.filter(r => r.testingApproval === "ACCEPTED").length, color: "#16a34a" },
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
            <h3 style={{ margin: 0, color: "#1f2937" }}>⏳ Pending Review</h3>
          </div>
          {pending.map((r) => (
            <div key={r.id}>
              <div onClick={() => setSelected(selected === r.id ? null : r.id)}
                style={{ padding: "16px 24px", borderBottom: "1px solid #f3f4f6", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "6px" }}>
                    <span style={{ fontWeight: "bold", color: "#1e3a8a", fontFamily: "monospace" }}>{r.reqNo}</span>
                    <span style={{ fontWeight: "600", color: "#1f2937" }}>{r.partName}</span>
                    <span style={{ ...statusColor(r.testingApproval), padding: "2px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" }}>{r.testingApproval}</span>
                  </div>
                  <div style={{ fontSize: "13px", color: "#6b7280", display: "flex", gap: "16px" }}>
                    <span>👤 {r.designerName}</span>
                    <span>🏢 {r.dept}</span>
                    <span>📅 {r.targetDate}</span>
                    <span>🧪 {r.typeOfTest}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button onClick={(e) => { e.stopPropagation(); accept(r.id); }} style={{
                    backgroundColor: "#16a34a", color: "white", padding: "8px 16px",
                    borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "bold", fontSize: "13px"
                  }}>✅ Accept</button>
                  <button onClick={(e) => { e.stopPropagation(); setSelected(r.id); }} style={{
                    backgroundColor: "#dc2626", color: "white", padding: "8px 16px",
                    borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "bold", fontSize: "13px"
                  }}>🔄 Send Back</button>
                </div>
              </div>

              {/* Send Back Comment Box */}
              {selected === r.id && (
                <div style={{ backgroundColor: "#fef2f2", padding: "16px 24px", borderBottom: "1px solid #e5e7eb" }}>
                  <label style={{ fontSize: "13px", fontWeight: "600", color: "#dc2626" }}>
                    Write what needs to be fixed:
                  </label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={3}
                    placeholder="E.g. Please correct the GIL part number..."
                    style={{ width: "100%", border: "1px solid #fca5a5", borderRadius: "8px", padding: "8px 12px", marginTop: "8px", fontSize: "14px", boxSizing: "border-box" }}
                  />
                  <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
                    <button onClick={() => sendBack(r.id)} style={{
                      backgroundColor: "#dc2626", color: "white", padding: "8px 16px",
                      borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "bold", fontSize: "13px"
                    }}>Send Back to Designer</button>
                    <button onClick={() => setSelected(null)} style={{
                      backgroundColor: "#e5e7eb", color: "#374151", padding: "8px 16px",
                      borderRadius: "8px", border: "none", cursor: "pointer", fontSize: "13px"
                    }}>Cancel</button>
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
                  <span style={{ ...statusColor(r.testingApproval), padding: "2px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" }}>{r.testingApproval}</span>
                </div>
                <div style={{ fontSize: "13px", color: "#6b7280", display: "flex", gap: "16px" }}>
                  <span>👤 {r.designerName}</span>
                  <span>🏢 {r.dept}</span>
                </div>
                {r.comments && (
                  <div style={{ marginTop: "8px", backgroundColor: "#fee2e2", border: "1px solid #fca5a5", borderRadius: "8px", padding: "8px 12px", fontSize: "13px", color: "#991b1b" }}>
                    💬 {r.comments}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TestingDashboard;