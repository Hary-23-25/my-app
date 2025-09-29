import React, { useState } from "react";
import { jsPDF } from "jspdf";
import { QRCodeCanvas } from "qrcode.react";
import citizen from "../assets/citizen.png"; 

function CitizenRegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    aadhaar: "",
  });

  const [registered, setRegistered] = useState(false);
  const [uniqueId, setUniqueId] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generateUniqueId = () => "CIT" + Math.floor(100000 + Math.random() * 900000);

  const handleRegister = () => {
    if (!formData.name || !formData.phone || !formData.email || !formData.aadhaar) {
      alert("⚠️ Please fill all fields!");
      return;
    }
    setUniqueId(generateUniqueId());
    setRegistered(true);
  };

  const downloadPDF = () => {
    const doc = new jsPDF();

    // Header
    doc.setFillColor(52, 152, 219);
    doc.rect(0, 0, 210, 25, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.text("Lifeline ID", 105, 17, { align: "center" });

    // Card
    doc.setFillColor(236, 240, 241);
    doc.roundedRect(15, 35, 180, 90, 5, 5, "F");

    // Text Data
    doc.setTextColor(44, 62, 80);
    doc.setFontSize(14);
    doc.text(`Unique ID: ${uniqueId}`, 25, 50);
    doc.text(`Name: ${formData.name}`, 25, 60);
    doc.text(`Phone: ${formData.phone}`, 25, 70);
    doc.text(`Email: ${formData.email}`, 25, 80);
    doc.text(`Aadhaar: ${formData.aadhaar}`, 25, 90);

    // Add Icon between data and QR code
    const icon = new Image();
    icon.src = citizen; // local imported icon
    icon.onload = () => {
      doc.addImage(icon, "PNG", 100, 55, 20, 20); // x, y, width, height

      // Add QR Code
      const qrCanvas = document.getElementById("qr-gen");
      if (qrCanvas) {
        const qrImg = qrCanvas.toDataURL("image/png");
        doc.addImage(qrImg, "PNG", 140, 50, 50, 50);
      }

      doc.save("CitizenCard.pdf");
    };
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        background: "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "1310px",
        maxWidth: "100%",
        padding: "40px 20px",
      }}
    >
      <h1 style={{ marginBottom: "30px", color: "#1c4dd4" }}>Citizen Registration</h1>

      {!registered && (
        <div
          style={{
            background: "white",
            padding: "50px",
            borderRadius: "20px",
            boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
            maxWidth: "400px",
            width: "100%",
          }}
        >
          <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} style={inputStyle} />
          <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} style={inputStyle} />
          <input type="email" name="email" placeholder="Email ID" value={formData.email} onChange={handleChange} style={inputStyle} />
          <input type="text" name="aadhaar" placeholder="Aadhaar Number" value={formData.aadhaar} onChange={handleChange} style={inputStyle} />
          <button onClick={handleRegister} style={btnStyle}>✅ Register</button>
        </div>
      )}

      {registered && (
        <div
          style={{
            marginTop: "30px",
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
            maxWidth: "450px",
            width: "100%",
            textAlign: "center",
            color: "#333",
          }}
        >
          <h2 style={{ color: "#4CAF50" }}>Registration Complete ✅</h2>
          <p><strong>Unique ID:</strong> {uniqueId}</p>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Phone:</strong> {formData.phone}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Aadhaar:</strong> {formData.aadhaar}</p>

          <div style={{ margin: "20px 0" }}>
            <QRCodeCanvas id="qr-gen" value={uniqueId} size={120} />
          </div>

          <button onClick={downloadPDF} style={btnStyleBlue}>📥 Download PDF</button>
        </div>
      )}
    </div>
  );
}

const inputStyle = { width: "100%", padding: "12px", margin: "12px 0", fontSize: "16px", borderRadius: "8px", border: "1px solid #ccc" };
const btnStyle = { width: "100%", padding: "12px", marginTop: "10px", fontSize: "16px", borderRadius: "10px", backgroundColor: "#1c4dd4", color: "white", border: "none", cursor: "pointer" };
const btnStyleBlue = { ...btnStyle, backgroundColor: "#3498db" };

export default CitizenRegisterPage;
