import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "30px",

        // ✅ Background image
        backgroundImage:
          "url('https://images.unsplash.com/photo-1559339352-11d035aa65de')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* ✅ Glass Card */}
      <div
        style={{
          backdropFilter: "blur(15px)",
          background: "rgba(255,255,255,0.1)",
          padding: "40px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          color: "white",
        }}
      >
        {/* Logo */}
        <img
          src="/logo.png"
          alt="logo"
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            marginBottom: "15px",
          }}
        />

        {/* Title */}
        <h1
          style={{
            fontSize: "40px",
            fontWeight: "bold",
            marginBottom: "10px",
          }}
        >
          Saffron Court
        </h1>

        {/* Subtitle */}
        <p style={{ fontSize: "18px", color: "#ddd" }}>
          Welcome! Manage your tables and orders
        </p>

        {/* Button */}
        <button
          onClick={() => navigate("/tables")}
          style={{
            marginTop: "20px",
            padding: "12px 20px",
            border: "none",
            borderRadius: "10px",
            background: "linear-gradient(45deg,#ff7e5f,#feb47b)",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          Enter Dashboard →
        </button>
      </div>
    </div>
  );
}

export default Home;