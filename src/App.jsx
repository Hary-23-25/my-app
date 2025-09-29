import './App.css'

function App() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      color: "white",
      fontFamily: "Arial, sans-serif",
      textAlign: "center",
      padding: "2rem"
    }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>🚀 Hackathon Project</h1>
      <p style={{ fontSize: "1.3rem", maxWidth: "600px" }}>
        Welcome to our demo! This project is built with <b>React + Vite</b>.
      </p>
      <div style={{ marginTop: "2rem" }}>
        <button style={{
          padding: "12px 24px",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#ff6b6b",
          color: "white",
          fontSize: "1rem",
          cursor: "pointer",
          marginRight: "1rem"
        }}>
          🔍 About
        </button>
        <button style={{
          padding: "12px 24px",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#4cafef",
          color: "white",
          fontSize: "1rem",
          cursor: "pointer"
        }}>
          👨‍💻 Team
        </button>
      </div>
    </div>
  )
}

export default App
