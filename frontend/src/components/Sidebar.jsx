import { Link, useNavigate } from "react-router-dom";

export default function Sidebar({ role }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div style={styles.sidebar}>
      <h3>{role.toUpperCase()}</h3>

      <Link to={`/${role}`}>Dashboard</Link>

      {role === "admin" && <Link to="/admin">Manage Users</Link>}
      {role === "teacher" && <Link to="/teacher">My Students</Link>}
      {role === "student" && <Link to="/student">My Profile</Link>}

      <button onClick={logout} style={styles.btn}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    height: "100vh",
    background: "#1e293b",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  btn: {
    marginTop: "auto",
    padding: "8px",
    border: "none",
    cursor: "pointer",
  },
};