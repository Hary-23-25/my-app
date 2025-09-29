import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewRegistrationPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    uniqueId: "",
    name: "",
    phone: "",
    email: "",
    aadhaar: "",
  });

  const [results, setResults] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Dummy search
  const handleSearch = () => {
    if (
      !formData.uniqueId &&
      !formData.name &&
      !formData.phone &&
      !formData.email &&
      !formData.aadhaar
    ) {
      alert("⚠️ Enter at least one field to search!");
      return;
    }

    // 🔹 Simulate DB results (later connect to Supabase/Node.js backend)
    const dummyResults = [
      {
        id: "CIT123456",
        name: "Arun Kumar",
        phone: "9876543210",
        email: "arun@example.com",
        aadhaar: "1234-5678-9101",
      },
      {
        id: "CIT654321",
        name: "Arun Kumar",
        phone: "9123456789",
        email: "arun.k@example.com",
        aadhaar: "5678-1234-0987",
      },
    ];

    setResults(dummyResults);
  };

  const handleConfirm = () => {
    if (!selectedPatient) {
      alert("⚠️ Please select a patient!");
      return;
    }
    alert(
      `✅ Patient confirmed: ${selectedPatient.name} (${selectedPatient.id})`
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)",
        fontFamily: "Arial, sans-serif",
        padding: "30px",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Login
      </h1>

      {/* Search Form */}
      <div
        style={{
          width: "auto",
          margin: "0 auto",
          background: "white",
          padding: "50px",
          borderRadius: "15px",
          boxShadow: "0 8px 15px rgba(0,0,0,0.1)",
        }}
      >
        <input
          type="text"
          name="uniqueId"
          placeholder="Unique ID"
          value={formData.uniqueId}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          type="email"
          name="email"
          placeholder="Email ID"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          type="text"
          name="aadhaar"
          placeholder="Aadhaar Number"
          value={formData.aadhaar}
          onChange={handleChange}
          style={inputStyle}
        />

        <button onClick={handleSearch} style={btnStyleBlue}>
          🔍 Search
        </button>

        <button
          onClick={() => alert("QR Scanner feature coming soon 🚀")}
          style={btnStyleGreen}
        >
          📷 Scan QR
        </button>
      </div>

      {/* Search Results */}
      {results.length > 0 && (
        <div
          style={{
            marginTop: "30px",
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            maxWidth: "700px",
            margin: "30px auto",
            boxShadow: "0 8px 15px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Search Results:</h3>
          {results.map((p, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "10px",
                margin: "10px 0",
                background:
                  selectedPatient?.id === p.id ? "#e0f7fa" : "#f9f9f9",
                cursor: "pointer",
                color: "#333",
              }}
              onClick={() => setSelectedPatient(p)}
            >
              <p>
                <strong>{p.name}</strong> ({p.id})
              </p>
              <p>📞 {p.phone} | ✉️ {p.email} | 🆔 {p.aadhaar}</p>
            </div>
          ))}

          {selectedPatient && (
            <div style={{ marginTop: "20px" }}>
              <button
                style={btnStyleBlue}
                onClick={() => navigate("/update-record")}
              >
                ✏️ Edit
              </button>
              <button
                style={btnStyleGreen}
                onClick={() => navigate("/view-record")}
              >
                👁️ View
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// --- Styles ---
const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "15px",
};

const btnStyleBlue = {
  width: "48%",
  marginRight: "4%",
  padding: "12px",
  fontSize: "16px",
  borderRadius: "10px",
  backgroundColor: "#3498db",
  color: "white",
  border: "none",
  cursor: "pointer",
};

const btnStyleGreen = {
  width: "48%",
  padding: "12px",
  fontSize: "16px",
  borderRadius: "10px",
  backgroundColor: "#2ecc71",
  color: "white",
  border: "none",
  cursor: "pointer",
};

const btnStyleOrange = {
  marginTop: "15px",
  width: "100%",
  padding: "12px",
  fontSize: "16px",
  borderRadius: "10px",
  backgroundColor: "#e67e22",
  color: "white",
  border: "none",
  cursor: "pointer",
};

export default NewRegistrationPage;
