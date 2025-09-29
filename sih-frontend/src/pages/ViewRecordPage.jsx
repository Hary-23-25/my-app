// src/pages/ViewRecordPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ViewRecordPage() {
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);

  useEffect(() => {
    // 🔹 Replace this with API call later
    const dummyRecords = [
      {
        date: "2025-09-15",
        allergies: "Peanuts",
        conditions: "Diabetes",
        surgeries: "Appendix removal (2019)",
        report: "blood_test_report.pdf",
      },
      {
        date: "2024-12-22",
        allergies: "Dust allergy",
        conditions: "Hypertension",
        surgeries: "None",
        report: "xray_chest.pdf",
      },
    ];
    setRecords(dummyRecords);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
        fontFamily: "Arial, sans-serif",
        padding: "30px",
        width: "1300px",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px", color: "#e74c3c" }}>
        📋 Patient Medical History
      </h1>

      <div
        style={{
          width: "100%",
          margin: "0 auto",
          maxWidth: "1000px",
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0 8px 15px rgba(0,0,0,0.1)",
        }}
      >
        {records.length === 0 ? (
          <p style={{ textAlign: "center", color: "#e67e22" }}>⚠️ No records found</p>
        ) : (
          records.map((record, index) => (
            <div
              key={index}
              style={{
                borderLeft: "4px solid #3498db",
                padding: "15px",
                marginBottom: "20px",
                background: "#f9f9f9",
                borderRadius: "10px",
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
              }}
            >
              <h3 style={{ color: "#2c3e50", marginBottom: "10px" }}>🗓️ {record.date}</h3>
              <p style={{ color: "#16a085", marginBottom: "5px" }}>
                <strong>Allergies:</strong> {record.allergies}
              </p>
              <p style={{ color: "#8e44ad", marginBottom: "5px" }}>
                <strong>Chronic Conditions:</strong> {record.conditions}
              </p>
              <p style={{ color: "#d35400", marginBottom: "5px" }}>
                <strong>Past Surgeries:</strong> {record.surgeries}
              </p>
              <p style={{ color: "#2980b9", marginBottom: "5px" }}>
                <strong>Medical Report:</strong>{" "}
                <a
                  href={`/${record.report}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#e74c3c", textDecoration: "none" }}
                >
                  📄 {record.report}
                </a>
              </p>
            </div>
          ))
        )}
      </div>

      {/* Next Button */}
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button
          style={{
            padding: "12px 30px",
            fontSize: "16px",
            borderRadius: "10px",
            backgroundColor: "#3498db",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
          onClick={() => navigate("/new-registration")}
        >
          ➡️ Next
        </button>
      </div>
    </div>
  );
}

export default ViewRecordPage;
