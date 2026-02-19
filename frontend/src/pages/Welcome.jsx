import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        .welcome {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f3f4f6;
        }
        .card {
          background: white;
          padding: 40px;
          border-radius: 10px;
          text-align: center;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          width: 350px;
        }
        button {
          width: 100%;
          padding: 12px;
          margin-top: 15px;
          font-size: 15px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
        }
        .login {
          background: #3b82f6;
          color: white;
        }
        .register {
          background: #10b981;
          color: white;
        }
      `}</style>

      <div className="welcome">
        <div className="card">
          <h2>Welcome to SIGNIFY</h2>
          <button className="login" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="register" onClick={() => navigate("/register")}>
            Register
          </button>
        </div>
      </div>
    </>
  );
}