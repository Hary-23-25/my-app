import React from "react";
import { useNavigate } from "react-router-dom";
import hospitalIcon from "../assets/medicine.png";
import healthImg from "../assets/health.jpg";
import patientImg from "../assets/patient.jpg";
import qrImg from "../assets/qr.png";
import doctorImg from "../assets/doctor.jpg";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "linear-gradient(135deg, #20e2f0ff 0%, #1c4dd4ff 100%)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <header
        style={{
    background: "linear-gradient(135deg, #ff6f61, #ffcc70)", // Header color
    color: "white",
    padding: "15px 10px",
    textAlign: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "15px",
  }}
>
  <img
    src={hospitalIcon}
    alt="Hospital Icon Left"
    style={{ width: "40px", height: "40px" }}
  />
  <h1 style={{ margin: 0 }}>Lifeline ID</h1>
  <img
    src={hospitalIcon}
    alt="Hospital Icon Right"
    style={{ width: "40px", height: "40px" }}
  />
      </header>

      {/* Awareness Section */}
      <section
        style={{
          flex: "1",
          padding: "40px 20px",
          textAlign: "center",
          overflowY: "auto",
        }}
      >
        <h2 style={{ color: "#333" }}>Why This Project?</h2>
        <p
          style={{
            maxWidth: "1500px",
            margin: "10px auto",
            fontSize: "16px",
            lineHeight: "1.6",
          }}
        >
          Our system helps citizens and hospitals maintain accurate medical
          records, ensures emergency access, and reduces delays in treatment.
          Citizens can generate a unique Life Line ID and QR code, while
          hospitals can safely view and update medical history.
        </p>

        {/* Images */}
{/* Images in Grid with Captions */}
<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "30px",
  }}
>

  <div style={{ textAlign: "center" }}>
    <img
      src={patientImg} 
      style={{
        borderRadius: "10px",
        width: "100%",
        height: "180px",
        objectFit: "cover",
      }}
    />
    <p style={{ marginTop: "8px", fontWeight: "bold" }}>Patient History</p>
  </div>

  <div style={{ textAlign: "center" }}>
    <img
      src={qrImg}
      alt="QR Code"
      style={{
        borderRadius: "10px",
        width: "100%",
        height: "180px",
        objectFit: "cover",
      }}
    />
    <p style={{ marginTop: "8px", fontWeight: "bold" }}>QR Code Access</p>
  </div>

  <div style={{ textAlign: "center" }}>
    <img
      src={doctorImg}
      alt="Doctor Consultation"
      style={{
        borderRadius: "10px",
        width: "100%",
        height: "180px",
        objectFit: "cover",
      }}
    />
    <p style={{ marginTop: "8px", fontWeight: "bold" }}>Doctor Consultation</p>
  </div>

  <div style={{ textAlign: "center" }}>
    <img
      src={healthImg}
      alt="Hospital Building"
      style={{
        borderRadius: "10px",
        width: "100%",
        height: "180px",
        objectFit: "cover",
      }}
    />
    <p style={{ marginTop: "8px", fontWeight: "bold" }}>Hospital Network</p>
  </div>
</div>
      </section>

      {/* Buttons */}
      <section style={{ textAlign: "center", padding: "20px" }}>
        <button
          style={{
            margin: "10px",
            padding: "15px 30px",
            fontSize: "18px",
            borderRadius: "10px",
            backgroundColor: "#33e683ff",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
          onClick={() => navigate("/citizen-page")}
        >
          Citizen 
        </button>

        <button
          style={{
            margin: "10px",
            padding: "15px 30px",
            fontSize: "18px",
            borderRadius: "10px",
            backgroundColor: "#9b3ce9ff",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
          onClick={() => navigate("/doctor-login")}
        >
          Doctor / Hospital Login
        </button>
      </section>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "20px",
          background: "linear-gradient(135deg, #1e3c72, #2a5298)", // Different new color
          color: "white",
        }}
      >
        <p>© 2025 Patient History Saver | Smart India Hackathon Demo</p>
      </footer>
    </div>
  );
}

export default HomePage;
