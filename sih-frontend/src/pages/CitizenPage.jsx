import { useNavigate } from "react-router-dom";

function CitizenPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
        display: "flex",
        flexDirection: "column",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Header */}
      <header
        style={{
          backgroundColor: "#003366",
          color: "white",
          padding: "15px",
          textAlign: "center",
        }}
      >
        <h1>Citizen Portal</h1>
      </header>

      {/* Content */}
      <div
        style={{
          flex: "1",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "50px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "60px",
            borderRadius: "20px", // edge-to-edge look
            boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
            width: "1130px",
            margin: "0 auto",
            maxWidth: "50%",
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "18px", color: "#444", marginBottom: "40px" }}>
            Welcome to the Citizen Portal. Choose an option to proceed:
          </p>

          <button
            style={{
              width: "60%",
              padding: "18px",
              fontSize: "20px",
              borderRadius: "10px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              cursor: "pointer",
              marginBottom: "25px",
              transition: "0.3s",
            }}
            onClick={() => navigate("/citizen-login")}
          >
            Login
          </button>

          <br />

          <button
            style={{
              width: "60%",
              padding: "18px",
              fontSize: "20px",
              borderRadius: "10px",
              backgroundColor: "#f39c12",
              color: "white",
              border: "none",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onClick={() => navigate("/citizen-register")}
          >
            New Registration
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "20px",
          background: "#003366",
          color: "white",
        }}
      >
        <p>© 2025 Patient History Saver | Citizen Portal</p>
      </footer>
    </div>
  );
}

export default CitizenPage;
