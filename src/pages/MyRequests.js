import React, { useState } from "react";

function MyRequests() {
  const [requests] = useState([
    {
      id: 1,
      reqNo: "TR-101-DR-2026",
      partName: "Shock Absorber",
      dept: "R&D",
      hodApproval: "APPROVED",
      testingApproval: "PENDING",
      status: "PENDING TESTING",
      comments: "",
    },
    {
      id: 2,
      reqNo: "TR-102-DR-2026",
      partName: "Spring",
      dept: "R&D",
      hodApproval: "PENDING",
      testingApproval: "PENDING",
      status: "PENDING HOD",
      comments: "",
    },
    {
      id: 3,
      reqNo: "TR-103-DR-2026",
      partName: "Valve",
      dept: "R&D",
      hodApproval: "APPROVED",
      testingApproval: "SENT BACK",
      status: "SENT BACK",
      comments: "Please correct the GIL part number.",
    },
  ]);

  const [selected, setSelected] = useState(null);

  const statusColor = (s) => {
    if (s === "ACCEPTED") return { backgroundColor: "#d1fae5", color: "#065f46" };
    if (s === "SENT BACK") return { backgroundColor: "#fee2e2", color: "#991b1b" };
    if (s === "PENDING HOD") return { backgroundColor: "#fef9c3", color: "#854d0e" };
    if (s === "PENDING TESTING") return { backgroundColor: "#dbeafe", color: "#1e40af" };
    return { backgroundColor: "#f3f4f6", color: "#374151" };
  };

  const approvalColor = (s) => {
    if (s === "APPROVED" || s === "ACCEPTED") return { color: "#16a34a", fontWeight: "bold" };
    if (s === "REJECTED" || s === "SENT BACK") return { color: "#dc2626", fontWeight: "bold" };
    return { color: "#d97706", fontWeight: "bold" };
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ backgroundColor: "white", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", overflow: "hidden", marginBottom: "24px" }}>
        <div style={{ backgroundColor: "#1e3a8a", color: "white", padding: "24px" }}>
          <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "bold" }}>MY REQUESTS</h2>
          <p style={{ margin: "4px 0 0", color: "#93c5fd", fontSize: "13px" }}>
            Track status of all your submitted test requests
          </p>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "16px", padding: "24px" }}>
          {[
            { label: "Total", value: requests.length, color: "#2563eb" },
            { label: "Pending HOD", value: requests.filter(r => r.status === "PENDING HOD").length, color: "#d97706" },
            { label: "Pending Testing", value: requests.filter(r => r.status === "PENDING TESTING").length, color: "#2563eb" },
            { label: "Accepted", value: requests.filter(r => r.status === "ACCEPTED").length, color: "#16a34a" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center", padding: "16px", backgroundColor: "#f9fafb", borderRadius: "8px" }}>
              <p style={{ margin: 0, fontSize: "32px", fontWeight: "bold", color: s.color }}>{s.value}</p>
              <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#6b7280" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ backgroundColor: "white", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ backgroundColor: "#f9fafb", borderBottom: "1px solid #e5e7eb" }}>
              {["Req No", "Part Name", "HOD Approval", "Testing Approval", "Status", "Action"].map((h) => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", color: "#4b5563", fontWeight: "600" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {requests.map((r) => (
              <React.Fragment key={r.id}>
                <tr
                  onClick={() => setSelected(selected === r.id ? null : r.id)}
                  style={{ borderBottom: "1px solid #e5e7eb", cursor: "pointer" }}
                >
                  <td style={{ padding: "12px 16px", color: "#1e3a8a", fontWeight: "bold", fontFamily: "monospace" }}>{r.reqNo}</td>
                  <td style={{ padding: "12px 16px", fontWeight: "500" }}>{r.partName}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={approvalColor(r.hodApproval)}>{r.hodApproval}</span>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={approvalColor(r.testingApproval)}>{r.testingApproval}</span>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{ ...statusColor(r.status), padding: "4px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" }}>
                      {r.status}
                    </span>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    {r.status === "SENT BACK" && (
                      <button style={{
                        backgroundColor: "#1e3a8a", color: "white",
                        padding: "6px 12px", borderRadius: "6px",
                        border: "none", cursor: "pointer", fontSize: "12px"
                      }}>
                        Fix & Resubmit
                      </button>
                    )}
                  </td>
                </tr>

                {/* Expanded Details */}
                {selected === r.id && (
                  <tr>
                    <td colSpan={6} style={{ backgroundColor: "#eff6ff", padding: "16px 24px" }}>
                      <div style={{ fontSize: "14px", color: "#374151" }}>
                        <strong>Dept:</strong> {r.dept}
                      </div>
                      {r.comments && (
                        <div style={{
                          marginTop: "10px", backgroundColor: "#fee2e2",
                          border: "1px solid #fca5a5", borderRadius: "8px",
                          padding: "10px 14px", color: "#991b1b", fontSize: "14px"
                        }}>
                          💬 <strong>Testing Head Comment:</strong> {r.comments}
                        </div>
                      )}
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MyRequests;