import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = () => {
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

    const res = login(email, password);

    if (!res.success) {
      setMsg("❌ " + res.message);
      return;
    }

    setMsg("✅ Login successful!");

    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <div>
      <Navbar />

      <div className="auth-container">
        <div className="auth-box">
          <h2>Welcome Back</h2>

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

          <button onClick={handleLogin}>Login</button>

          {msg && <p className="msg">{msg}</p>}

          <p>
            Don’t have an account? <Link to="/signup">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}