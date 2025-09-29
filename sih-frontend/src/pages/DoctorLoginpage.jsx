import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function DoctorLoginpage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    hospitalName: "",
    hospitalId: "",
    userId: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    if (!formData.hospitalName || !formData.hospitalId || !formData.userId || !formData.password) {
      alert("⚠️ Please fill all fields!");
      return;
    }
    alert(`✅ Logged in as ${formData.userId} at ${formData.hospitalName}`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
        fontFamily: "Arial, sans-serif",
        width: "1350px",
        maxWidth: "100%",

      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "60px",
          width: "350px",
          boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#4fc718ff" }}>Doctor Login</h2>
        <input
          type="text"
          name="hospitalName"
          placeholder="Hospital Name"
          value={formData.hospitalName}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          type="text"
          name="hospitalId"
          placeholder="Hospital ID"
          value={formData.hospitalId}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          type="text"
          name="userId"
          placeholder="User ID"
          value={formData.userId}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={inputStyle}
        /> 
        <button
          style={btnStyle}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#45a049")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#4CAF50")}
          onClick={() => {
            handleLogin();
            navigate("/new-registration");
          }}
        >
          🔑 Login
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "16px",
};

const btnStyle = {
  width: "100%",
  padding: "12px",
  fontSize: "16px",
  borderRadius: "10px",
  backgroundColor: "#4CAF50",
  color: "white",
  border: "none",
  cursor: "pointer",
  transition: "0.3s",
};

const btnHoverStyle = {
  backgroundColor: "#45a049",
};

export default DoctorLoginpage;