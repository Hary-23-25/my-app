import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CitizenLoginPage() {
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

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Dummy search function (later connect to DB)
  const handleSearch = () => {
    const dummyPatients = [
      { id: 1, name: "Rahul Sharma", phone: "9876543210", email: "rahul@example.com", aadhaar: "1234-5678-9012" },
      { id: 2, name: "Ravi Kumar", phone: "9123456780", email: "ravi@example.com", aadhaar: "2345-6789-0123" },
      { id: 3, name: "Rahul Sharma", phone: "9988776655", email: "rahulsharma@example.com", aadhaar: "3456-7890-1234" },
    ];
    setResults(dummyPatients);
  };

  // Dummy QR Scan function
  const handleQrScan = () => {
    alert("📷 QR Scanner will be integrated here later!");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
        fontFamily: "Arial, sans-serif",
        padding: "30px",
        color: "#2c3e50",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#e74c3c", marginBottom: "20px" }}>
        Citizen Login / Search
      </h1>

      {/* Form Section */}
      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "50px",
          width: "auto",
          maxWidth: "50%",
          margin: "0 auto",
          boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
        }}
      >
        <input
          type="text"
          name="uniqueId"
          placeholder="Unique ID"
          value={formData.uniqueId}
          onChange={handleChange}
          style={{ ...inputStyle, color: "#2980b9", "::placeholder": { color: "#95a5a6" } }}
        />
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          style={{ ...inputStyle, color: "#16a085" }}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          style={{ ...inputStyle, color: "#8e44ad" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email ID"
          value={formData.email}
          onChange={handleChange}
          style={{ ...inputStyle, color: "#d35400" }}
        />
        <input
          type="text"
          name="aadhaar"
          placeholder="Aadhaar Number"
          value={formData.aadhaar}
          onChange={handleChange}
          style={{ ...inputStyle, color: "#c0392b" }}
        />

        {/* Buttons */}
        <button onClick={handleSearch} style={btnStyleGreen}>
          🔍 Search
        </button>
        <button onClick={handleQrScan} style={btnStyleOrange}>
          📷 QR Scan
        </button>
      </div>

      {/* Search Results */}
      {results.length > 0 && (
        <div
          style={{
            marginTop: "30px",
            background: "white",
            borderRadius: "20px",
            padding: "20px",
            maxWidth: "700px",
            marginLeft: "auto",
            marginRight: "auto",
            boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
          }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#e67e22" }}>
            Search Results
          </h2>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {results.map((patient) => (
              <li
                key={patient.id}
                onClick={() => setSelectedPatient(patient)}
                style={{
                  padding: "15px",
                  borderRadius: "12px",
                  border:
                    selectedPatient?.id === patient.id
                      ? "2px solid #4CAF50"
                      : "1px solid #e97575ff",
                  marginBottom: "10px",
                  cursor: "pointer",
                  color: "#34495e",
                  background: selectedPatient?.id === patient.id ? "#dff9e1" : "#fafafa",
                }}
              >
                <strong style={{ color: "#2980b9" }}>{patient.name}</strong> |{" "}
                <span style={{ color: "#16a085" }}>{patient.phone}</span> |{" "}
                <span style={{ color: "#8e44ad" }}>{patient.email}</span> |{" "}
                <span style={{ color: "#d35400" }}>{patient.aadhaar}</span>
              </li>
            ))}
          </ul>
          {selectedPatient && (
            <button
              style={btnStyleGreen}
              onClick={() => {
                alert(
                  `✅ Confirmed: ${selectedPatient.name} (${selectedPatient.phone})`
                );
                navigate("/view-record");
              }}
            >
              Confirm
            </button>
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
  marginBottom: "15px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "16px",
};

const btnStyleGreen = {
  width: "48%",
  padding: "12px",
  fontSize: "16px",
  borderRadius: "10px",
  backgroundColor: "#4CAF50",
  color: "white",
  border: "none",
  cursor: "pointer",
  marginRight: "4%",
};

const btnStyleOrange = {
  width: "48%",
  padding: "12px",
  fontSize: "16px",
  borderRadius: "10px",
  backgroundColor: "#f39c12",
  color: "white",
  border: "none",
  cursor: "pointer",
};

export default CitizenLoginPage;
