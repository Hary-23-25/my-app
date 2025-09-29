// src/pages/UpdateRecordPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function UpdateRecordPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    allergies: "",
    conditions: "",
    surgeries: "",
    medications: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Data:", formData);
    alert("Record Updated Successfully!");
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #ff7eb3, #65c7f7, #0052d4)",
        display: "flex",
        width: "350%",
        maxWidth: "1300px",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "auto",
          height: "100%",
          background: "white",
          padding: "50px",
          borderRadius: "20px", // full edge-to-edge (optional: set 15px if you want rounded)
          boxShadow: "0 8px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#333",
            marginBottom: "30px",
          }}
        >
          Update Medical Record
        </h1>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "20px" }}
        >
          <input
            type="text"
            name="allergies"
            placeholder="Allergies"
            value={formData.allergies}
            onChange={handleChange}
            style={{
              padding: "15px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "16px",
            }}
          />
          <input
            type="text"
            name="conditions"
            placeholder="Medical Conditions"
            value={formData.conditions}
            onChange={handleChange}
            style={{
              padding: "15px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "16px",
            }}
          />
          <input
            type="text"
            name="surgeries"
            placeholder="Past Surgeries"
            value={formData.surgeries}
            onChange={handleChange}
            style={{
              padding: "15px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "16px",
            }}
          />
          <input
            type="text"
            name="medications"
            placeholder="Medications"
            value={formData.medications}
            onChange={handleChange}
            style={{
              padding: "15px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "16px",
            }}
          />

          <button
            type="submit"
            style={{
              padding: "15px",
              borderRadius: "10px",
              border: "none",
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              color: "white",
              fontSize: "18px",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onClick={() => navigate("/view-record")}
          >
            Update Record
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateRecordPage;
