import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const WaiterLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/waiter-login/", {
        username,
        password,
      });

      localStorage.setItem("waiter", JSON.stringify(res.data));
      navigate("/dashboard");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="p-4 text-center"
        style={{
          width: "350px",
          borderRadius: "20px",
          backdropFilter: "blur(15px)",
          background: "rgba(255,255,255,0.1)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          color: "white",
        }}
      >
        <h3 className="mb-2">Waiter Login</h3>
        <p className="text-light small">Access your dashboard</p>

        <input
          type="text"
          className="form-control mb-3"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="btn w-100"
          style={{
            background: "linear-gradient(45deg,#ff7e5f,#feb47b)",
            color: "white",
          }}
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default WaiterLogin;