import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaUsers,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaSignOutAlt,
  FaBars,
  FaPlus,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [sidebar, setSidebar] = useState(true);
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "student",
    password: "",
  });

  const token = localStorage.getItem("token");
  const storedUser = JSON.parse(localStorage.getItem("user"));

  /* ================= AUTH ================= */
  useEffect(() => {
    if (!token || storedUser?.role !== "admin") {
      navigate("/login");
    }
  }, [navigate, token, storedUser]);

  /* ================= LOAD USERS ================= */
  const loadUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch {
      alert("Failed to load users");
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  /* ================= STATS ================= */
  const students = users.filter((u) => u.role === "student").length;
  const teachers = users.filter((u) => u.role === "teacher").length;

  const filteredUsers =
    filter === "all" ? users : users.filter((u) => u.role === filter);

  /* ================= LOGOUT ================= */
  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  /* ================= ADD / UPDATE ================= */
  const submitForm = async () => {
    try {
      if (editingUser) {
        await axios.put(
          `http://localhost:5000/api/admin/users/${editingUser._id}`,
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(
          "http://localhost:5000/api/admin/users",
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      setShowForm(false);
      setEditingUser(null);
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        role: "student",
        password: "",
      });
      loadUsers();
    } catch {
      alert("Operation failed");
    }
  };

  /* ================= DELETE ================= */
  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    await axios.delete(
      `http://localhost:5000/api/admin/users/${id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    loadUsers();
  };

  return (
    <div className="admin-layout">
      {/* ================= SIDEBAR ================= */}
      <aside className={`admin-sidebar ${sidebar ? "open" : "close"}`}>
        <h2>{sidebar && "👑 Admin Panel"}</h2>

        <button className="admin-menu active">
          <FaUsers /> {sidebar && "Dashboard"}
        </button>

        {/* LOGOUT FIXED AT BOTTOM */}
        <button className="admin-menu logout" onClick={logout}>
          <FaSignOutAlt /> {sidebar && "Logout"}
        </button>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="admin-main">
        <header className="admin-header">
          <button onClick={() => setSidebar(!sidebar)}>
            <FaBars />
          </button>
          <h3>Admin Dashboard</h3>
        </header>

        {/* STATS */}
        <section className="admin-stats">
          <div className="stat-card">
            <FaUsers />
            <h4>Total Users</h4>
            <p>{users.length}</p>
          </div>
          <div className="stat-card">
            <FaUserGraduate />
            <h4>Students</h4>
            <p>{students}</p>
          </div>
          <div className="stat-card">
            <FaChalkboardTeacher />
            <h4>Teachers</h4>
            <p>{teachers}</p>
          </div>
        </section>

        {/* ACTION BAR */}
        <div className="action-bar">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="student">Students</option>
            <option value="teacher">Teachers</option>
          </select>

          {/* ANIMATED BUTTON */}
          <button className="add-btn" onClick={() => setShowForm(true)}>
            <FaPlus /> Add User
          </button>
        </div>

        {/* USERS TABLE */}
        <section className="table-box">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u, i) => (
                <tr key={u._id}>
                  <td>{i + 1}</td>
                  <td>{u.firstName} {u.lastName}</td>
                  <td>{u.email}</td>
                  <td className={`role ${u.role}`}>{u.role}</td>
                  <td>
                    <FaEdit
                      className="icon"
                      onClick={() => {
                        setEditingUser(u);
                        setForm({ ...u, password: "" });
                        setShowForm(true);
                      }}
                    />
                    <FaTrash
                      className="icon delete"
                      onClick={() => deleteUser(u._id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>

      {/* ADD / EDIT MODAL */}
      {showForm && (
        <div className="modal">
          <div className="modal-box">
            <h3>{editingUser ? "Edit User" : "Add User"}</h3>

            <input placeholder="First Name" value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })} />

            <input placeholder="Last Name" value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })} />

            <input placeholder="Email" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />

            <select value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>

            {!editingUser && (
              <input type="password" placeholder="Password"
                onChange={(e) => setForm({ ...form, password: e.target.value })} />
            )}

            <button onClick={submitForm}>Save</button>
            <button className="cancel" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* ================= CSS ================= */}
      <style>{`
        .admin-layout{display:flex;height:100vh;background:#f3f4f6}
        .admin-sidebar{width:220px;background:#111827;color:white;padding:15px;display:flex;flex-direction:column}
        .admin-menu{padding:10px;border:none;background:none;color:#cbd5e1;cursor:pointer}
        .admin-menu.logout{margin-top:auto;color:#f87171}
        .admin-main{flex:1}
        .admin-header{height:60px;background:white;display:flex;gap:15px;align-items:center;padding:0 20px}
        .admin-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:20px}
        .stat-card{background:white;padding:20px;border-radius:10px;text-align:center}

        .action-bar{display:flex;justify-content:space-between;padding:0 15px;margin-bottom:10px;height:50px;width:100%}

        /* ADD USER BUTTON ANIMATION */
        .add-btn{
          background:#2563eb;
          color:white;
          padding:10px 14px;
          border:none;
          border-radius:6px;
          display:flex;
          align-items:center;
          gap:8px;
          cursor:pointer;
          transition:0.3s;
          animation:pulse 2s infinite;
          height:40px;
        }
        .add-btn:hover{transform:scale(1.05);background:#1d4ed8}

        @keyframes pulse{
          0%{box-shadow:0 0 0 0 rgba(37,99,235,.6)}
          70%{box-shadow:0 0 0 10px rgba(37,99,235,0)}
          100%{box-shadow:0 0 0 0 rgba(37,99,235,0)}
        }

        table{width:100%;background:white}
        th,td{padding:10px;border-bottom:1px solid #e5e7eb}
        .icon{cursor:pointer;margin:0 6px}
        .delete{color:#dc2626}

        .modal{position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center}
        .modal-box{background:white;padding:20px;border-radius:8px;width:300px}
        .modal-box input,select{width:100%;margin-bottom:10px;padding:8px}
        .cancel{background:#f87171;color:white}
      `}</style>
    </div>
  );
}
