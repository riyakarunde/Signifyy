import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secret, setSecret] = useState("");
  const [showPw, setShowPw] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password, secret });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (res.data.user.role === "admin") navigate("/admin");
      else if (res.data.user.role === "teacher") navigate("/teacher");
      else navigate("/student");
    } catch (err) {
      alert(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
      <style>{`
        body { background: #f3f4f6; }
        .login-wrapper { min-height: 100vh; display: flex; align-items: center; justify-content: center; }
        .login-card { width: 380px; background: #fff; padding: 30px; border-radius: 10px; box-shadow: 0 10px 25px rgba(0,0,0,.1); }
        .login-title { font-size: 22px; font-weight: bold; margin-bottom: 20px; }
        .login-card input { width: 100%; padding: 12px; margin-bottom: 14px; border-radius: 6px; border: 1px solid #d1d5db; }
        .pw-box { position: relative; }
        .eye { position: absolute; right: 10px; top: 12px; cursor: pointer; }
        .login-btn { width: 100%; padding: 12px; background: #3b82f6; color: white; border: none; border-radius: 6px; }
        .register-text { text-align: center; margin-top: 16px; }
      `}</style>

      <div className="login-wrapper">
        <div className="login-card">
          <div className="login-title">🔐 Login</div>

          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          
          <div className="pw-box">
            <input type={showPw ? "text" : "password"} placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
            <span className="eye" onClick={() => setShowPw(!showPw)}>{showPw ? "🙈" : "👁️"}</span>
          </div>

          <input type="text" placeholder="Secret Code (Teacher / Admin)" value={secret} onChange={e => setSecret(e.target.value)} />

          <button className="login-btn" onClick={handleLogin}>Login</button>

          <div className="register-text">
            Don&apos;t have an account? <Link to="/register">Register</Link>
          </div>
        </div>
      </div>
    </>
  );
}
