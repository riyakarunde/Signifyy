import { useState } from "react";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    state: "",
    district: "",
    role: "student",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (Object.values(form).some(v => !v)) {
      alert("All fields are required");
      return false;
    }
    if (!/^\d{10}$/.test(form.phone)) {
      alert("Phone number must be exactly 10 digits");
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      alert("Invalid email");
      return false;
    }
    if (form.password.length < 6) {
      alert("Password must be at least 6 characters");
      return false;
    }
    return true;
  };

  const register = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      alert("Registration successful! You can now login.");
      navigate("/login");
    } catch (err) {
      alert(err?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <>
      <style>{`
        .auth-card { 
          width: 420px; 
          margin: 80px auto; 
          background: #fff; 
          padding: 30px; 
          border-radius: 10px; 
          box-shadow: 0 10px 25px rgba(0,0,0,0.1); 
        }
        .auth-card input, select { 
          width: 100%; 
          padding: 12px; 
          margin-bottom: 12px; 
          border-radius: 6px; 
          border: 1px solid #d1d5db; 
        }
        .pw-box { 
          position: relative; 
        }
        .eye { 
          position: absolute; 
          right: 12px; 
          top: 14px; 
          cursor: pointer; 
        }
        button { 
          width: 100%; 
          padding: 12px; 
          background: #3b82f6; 
          color: #fff; 
          border: none; 
          border-radius: 6px; 
          cursor: pointer; 
          font-weight: 600; 
        }
        .link { 
          text-align: center; 
          margin-top: 10px; 
        }
      `}</style>

      <div className="auth-card">
        <h2>📝 Register</h2>

        <form onSubmit={register}>
          <input name="firstName" type="text" placeholder="First Name" value={form.firstName} onChange={handleChange} required />
          <input name="lastName" type="text" placeholder="Last Name" value={form.lastName} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          
          <div className="pw-box">
            <input name="password" type={showPassword ? "text" : "password"} placeholder="Password" value={form.password} onChange={handleChange} required />
            <span className="eye" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <input name="phone" type="tel" placeholder="Phone (10 digits)" value={form.phone} onChange={handleChange} required />
          <input name="state" type="text" placeholder="State" value={form.state} onChange={handleChange} required />
          <input name="district" type="text" placeholder="District" value={form.district} onChange={handleChange} required />

          <select name="role" value={form.role} onChange={handleChange}>
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>

          <button type="submit">Register</button>
        </form>

        <div className="link">
          Already registered? <Link to="/login">Login</Link>
        </div>
      </div>
    </>
  );
}
