import React, { useState } from "react";
import { useDropzone } from "react-dropzone";

function NewForm() {
  const [form, setForm] = useState({
    designerName: "", dept: "", qty: "", partName: "",
    gilPartNo: "", custPartNo: "", custSerialNo: "",
    application: "", productStage: "", reportCirculation: "",
    typeOfTest: "", reportType: "", purpose: "",
    testName: "", testSpec: "", specialNotes: "",
    sampleDisposal: "", targetDate: "",
  });
  const [files, setFiles] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "application/pdf": [],
      "application/msword": [],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [],
    },
    onDrop: (acceptedFiles) => setFiles((prev) => [...prev, ...acceptedFiles]),
  });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = () => {
    if (!form.designerName || !form.partName) {
      alert("Please fill Designer Name and Part Name!");
      return;
    }
    setSubmitted(true);
  };

  const inputStyle = {
    width: "100%", border: "1px solid #d1d5db", borderRadius: "8px",
    padding: "8px 12px", marginTop: "4px", fontSize: "14px",
    boxSizing: "border-box",
  };
  const labelStyle = { fontSize: "13px", fontWeight: "600", color: "#4b5563" };

  if (submitted) return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
      <div style={{ backgroundColor: "white", borderRadius: "12px", padding: "48px", textAlign: "center", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
        <div style={{ fontSize: "64px", marginBottom: "16px" }}>✅</div>
        <h2 style={{ margin: "0 0 8px", color: "#1f2937" }}>Request Submitted!</h2>
        <p style={{ color: "#6b7280", marginBottom: "24px" }}>Sent to HOD for approval.</p>
        <button onClick={() => { setSubmitted(false); setFiles([]); }} style={{
          backgroundColor: "#1e3a8a", color: "white",
          padding: "10px 24px", borderRadius: "8px", border: "none", cursor: "pointer"
        }}>Submit Another</button>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <div style={{ backgroundColor: "white", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", overflow: "hidden" }}>
        <div style={{ backgroundColor: "#1e3a8a", color: "white", padding: "24px" }}>
          <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "bold" }}>TEST REQUEST FORM</h2>
          <p style={{ margin: "4px 0 0", color: "#93c5fd", fontSize: "13px" }}>Fill all details and submit for HOD approval</p>
        </div>

        <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>

          {/* Row 1 */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
            <div><label style={labelStyle}>DESIGNER NAME *</label><input name="designerName" value={form.designerName} onChange={handle} style={inputStyle} /></div>
            <div><label style={labelStyle}>DEPT</label><input name="dept" value={form.dept} onChange={handle} style={inputStyle} /></div>
            <div><label style={labelStyle}>TARGET DATE</label><input type="date" name="targetDate" value={form.targetDate} onChange={handle} style={inputStyle} /></div>
          </div>

          {/* Row 2 */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
            <div><label style={labelStyle}>PART NAME *</label><input name="partName" value={form.partName} onChange={handle} style={inputStyle} /></div>
            <div><label style={labelStyle}>GIL PART NO</label><input name="gilPartNo" value={form.gilPartNo} onChange={handle} style={inputStyle} /></div>
            <div><label style={labelStyle}>CUST. PART NO</label><input name="custPartNo" value={form.custPartNo} onChange={handle} style={inputStyle} /></div>
          </div>

          {/* Row 3 */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
            <div><label style={labelStyle}>QTY</label><input name="qty" value={form.qty} onChange={handle} style={inputStyle} /></div>
            <div><label style={labelStyle}>CUST. SERIAL NO</label><input name="custSerialNo" value={form.custSerialNo} onChange={handle} style={inputStyle} /></div>
            <div><label style={labelStyle}>APPLICATION</label><input name="application" value={form.application} onChange={handle} style={inputStyle} /></div>
          </div>

          {/* Product Stage */}
          <div>
            <label style={labelStyle}>PRODUCT STAGE</label>
            <div style={{ display: "flex", gap: "16px", marginTop: "8px", flexWrap: "wrap" }}>
              {["Prototype", "OTS", "Audit", "Bench Marking", "Warranty"].map((s) => (
                <label key={s} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", cursor: "pointer" }}>
                  <input type="radio" name="productStage" value={s} onChange={handle} checked={form.productStage === s} />{s}
                </label>
              ))}
            </div>
          </div>

          {/* Report Circulation */}
          <div>
            <label style={labelStyle}>REPORT CIRCULATION</label>
            <div style={{ display: "flex", gap: "16px", marginTop: "8px", flexWrap: "wrap" }}>
              {["Internal", "Collaborator", "Customer"].map((r) => (
                <label key={r} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", cursor: "pointer" }}>
                  <input type="radio" name="reportCirculation" value={r} onChange={handle} checked={form.reportCirculation === r} />{r}
                </label>
              ))}
            </div>
          </div>

          {/* Type of Test & Report Type */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label style={labelStyle}>TYPE OF TEST</label>
              <div style={{ display: "flex", gap: "16px", marginTop: "8px" }}>
                {["Performance", "Durability"].map((t) => (
                  <label key={t} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", cursor: "pointer" }}>
                    <input type="radio" name="typeOfTest" value={t} onChange={handle} checked={form.typeOfTest === t} />{t}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label style={labelStyle}>REPORT / DATA</label>
              <div style={{ display: "flex", gap: "16px", marginTop: "8px" }}>
                {["R - Formal Report", "D - Raw Data"].map((t) => (
                  <label key={t} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", cursor: "pointer" }}>
                    <input type="radio" name="reportType" value={t} onChange={handle} checked={form.reportType === t} />{t}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Purpose */}
          <div><label style={labelStyle}>PURPOSE</label><input name="purpose" value={form.purpose} onChange={handle} style={inputStyle} /></div>

          {/* Test Name & Spec */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div><label style={labelStyle}>TEST NAME</label><textarea name="testName" value={form.testName} onChange={handle} rows={3} style={inputStyle} /></div>
            <div><label style={labelStyle}>TEST SPECIFICATION</label><textarea name="testSpec" value={form.testSpec} onChange={handle} rows={3} style={inputStyle} /></div>
          </div>

          {/* Special Notes */}
          <div><label style={labelStyle}>SPECIAL NOTES</label><textarea name="specialNotes" value={form.specialNotes} onChange={handle} rows={2} style={inputStyle} /></div>

          {/* Sample Disposal */}
          <div>
            <label style={labelStyle}>SAMPLE DISPOSAL</label>
            <div style={{ display: "flex", gap: "16px", marginTop: "8px" }}>
              {["Retain", "Return", "Scrap"].map((s) => (
                <label key={s} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", cursor: "pointer" }}>
                  <input type="radio" name="sampleDisposal" value={s} onChange={handle} checked={form.sampleDisposal === s} />{s}
                </label>
              ))}
            </div>
          </div>

          {/* Drag & Drop File Upload */}
          <div>
            <label style={labelStyle}>ATTACH DOCUMENTS (PDF / Word)</label>
            <div {...getRootProps()} style={{
              marginTop: "8px", border: "2px dashed",
              borderColor: isDragActive ? "#1e3a8a" : "#d1d5db",
              borderRadius: "8px", padding: "32px",
              textAlign: "center", cursor: "pointer",
              backgroundColor: isDragActive ? "#eff6ff" : "#f9fafb",
            }}>
              <input {...getInputProps()} />
              <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>
                {isDragActive ? "Drop files here..." : "Drag & drop PDF or Word files here, or click to select"}
              </p>
            </div>
            {files.length > 0 && (
              <div style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
                {files.map((file, index) => (
                  <div key={index} style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    backgroundColor: "#f0fdf4", border: "1px solid #bbf7d0",
                    borderRadius: "8px", padding: "8px 12px"
                  }}>
                    <span style={{ fontSize: "13px", color: "#15803d" }}>📎 {file.name}</span>
                    <button onClick={() => setFiles(files.filter((_, i) => i !== index))}
                      style={{ background: "none", border: "none", color: "#dc2626", cursor: "pointer", fontSize: "16px" }}>✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <button onClick={submit} style={{
            width: "100%", backgroundColor: "#1e3a8a", color: "white",
            padding: "14px", borderRadius: "8px", border: "none",
            fontSize: "16px", fontWeight: "bold", cursor: "pointer"
          }}>
            Submit to HOD for Approval →
          </button>

        </div>
      </div>
    </div>
  );
}

export default NewForm;