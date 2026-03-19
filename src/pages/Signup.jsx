import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const { signup, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignup = () => {
    // Already logged in
    if (user) {
      setMsg("⚠️ You are already logged in!");
      return;
    }

    // Empty fields
    if (!email || !password) {
      setMsg("❌ Please fill all fields");
      return;
    }

    const res = signup(email, password);

    if (!res.success) {
      setMsg("⚠️ " + res.message);
      return;
    }

    setMsg("✅ Signup successful! Please login.");

    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

  return (
    <div>
      <Navbar />

      <div className="auth-container">
        <div className="auth-box">
          <h2>Create Account</h2>

          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleSignup}>Sign Up</button>

          {msg && <p className="msg">{msg}</p>}

          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}