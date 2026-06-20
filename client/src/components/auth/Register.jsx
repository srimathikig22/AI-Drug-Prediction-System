import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const register = async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    await axios.post("http://localhost:5000/api/auth/register", {
      name,
      email,
      password
    });

    alert("Registered successfully! Please login.");
    navigate("/");
  };

  return (
    <div className="bio-bg">
      <div className="bio-card">
        <div className="bio-logo">🧪</div>
        <div className="bio-title">Create Research Account</div>
        <div className="bio-subtitle">Join the Drug Discovery Lab</div>

        <input
          placeholder="Researcher Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          placeholder="Researcher Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button className="bio-btn" onClick={register}>
          Register Researcher
        </button>

        <div className="bio-link" onClick={() => navigate("/")}>
          Already registered? <span>Login here</span>
        </div>
      </div>
    </div>
  );
}
