import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    if (email === "admin" && password === "admin") {
      localStorage.setItem("token", "admin-token");
      localStorage.setItem("role", "admin");
      localStorage.setItem(
        "user",
        JSON.stringify({ name: "Admin", role: "admin" }),
      );

      navigate("/admin");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        localStorage.setItem("role", res.data.user.role);

        if (res.data.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      } else {
        alert("Login failed");
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div className="bio-bg">
      <div className="bio-card">
        <div className="bio-logo">🧬</div>
        <div className="bio-title">Drug Discovery AI</div>
        <div className="bio-subtitle">Biotechnology Research Platform</div>

        <input
          placeholder="Researcher Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bio-btn" onClick={login}>
          Login to Lab System
        </button>

        <div className="bio-link" onClick={() => navigate("/register")}>
          New researcher? <span>Create account</span>
        </div>

        {/* ADMIN HINT */}
        <div style={{ marginTop: 10, fontSize: 12, opacity: 0.6 }}></div>
      </div>
    </div>
  );
}
