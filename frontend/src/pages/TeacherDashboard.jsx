import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LiveClass from "../components/teacher/LiveLecture";
import Notice from "../components/teacher/Notices";
import {
  FaUserCircle,
  FaEdit,
  FaChalkboardTeacher,
  FaBullhorn,
  FaSignOutAlt,
  FaBars,
  FaSave,
} from "react-icons/fa";

export default function TeacherDashboard() {
  const navigate = useNavigate();

  /* ================= AUTH ================= */
  const [user, setUser] = useState(null);

  /* ================= UI ================= */
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("live");
  const [profileOpen, setProfileOpen] = useState(false);
  const [editProfile, setEditProfile] = useState(false);

  /* ================= PROFILE ================= */
  const [profileData, setProfileData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  /* ================= GREETING ================= */
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  /* ================= AUTH CHECK ================= */
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    if (!token || !storedUser || storedUser.role !== "teacher") {
      navigate("/login");
    } else {
      setUser(storedUser);
      setProfileData({
        firstName: storedUser.firstName,
        lastName: storedUser.lastName,
        email: storedUser.email,
      });
    }
  }, [navigate]);

  /* ================= ACTIONS ================= */
  const saveProfile = () => {
    const updatedUser = { ...user, ...profileData };
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setEditProfile(false);
    alert("✅ Profile updated");
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div style={styles.container}>
      {/* ================= SIDEBAR ================= */}
      <aside style={{ ...styles.sidebar, width: sidebarOpen ? 230 : 70 }}>
        <h2 style={styles.logo}>{sidebarOpen && "👨‍🏫 Teacher"}</h2>

        <button
          style={activeTab === "live" ? styles.activeBtn : styles.menuBtn}
          onClick={() => setActiveTab("live")}
        >
          <FaChalkboardTeacher />
          {sidebarOpen && "Live Class"}
        </button>

        <button
          style={activeTab === "notice" ? styles.activeBtn : styles.menuBtn}
          onClick={() => setActiveTab("notice")}
        >
          <FaBullhorn />
          {sidebarOpen && "Notices"}
        </button>

        <button style={styles.logoutBtn} onClick={logout}>
          <FaSignOutAlt />
          {sidebarOpen && "Logout"}
        </button>
      </aside>

      {/* ================= MAIN ================= */}
      <main style={styles.main}>
        {/* ================= HEADER ================= */}
        <header style={styles.header}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={styles.toggle}>
            <FaBars />
          </button>

          <h3>
            {getGreeting()}, {user.firstName} 👋
          </h3>

          <div style={styles.profile}>
            <FaUserCircle size={28} onClick={() => setProfileOpen(!profileOpen)} />

            {profileOpen && (
              <div style={styles.profileBox}>
                {!editProfile ? (
                  <>
                    <strong>
                      {user.firstName} {user.lastName}
                    </strong>
                    <p>{user.email}</p>
                    <button
                      onClick={() => setEditProfile(true)}
                      style={styles.smallBtn}
                    >
                      <FaEdit /> Edit
                    </button>
                  </>
                ) : (
                  <>
                    <input
                      value={profileData.firstName}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          firstName: e.target.value,
                        })
                      }
                    />
                    <input
                      value={profileData.lastName}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          lastName: e.target.value,
                        })
                      }
                    />
                    <input
                      value={profileData.email}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          email: e.target.value,
                        })
                      }
                    />
                    <button onClick={saveProfile} style={styles.smallBtn}>
                      <FaSave /> Save
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </header>

        {/* ================= CONTENT ================= */}
        <section style={styles.content}>
          {activeTab === "live" && <LiveClass />}
          {activeTab === "notice" && <Notice />}
        </section>
      </main>
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  container: { display: "flex", height: "700px", background: "#f3f4f6" },
  sidebar: {
    background: "#111827",
    color: "#fff",
    padding: 15,
    display: "flex",
    flexDirection: "column",
  },
  logo: { textAlign: "center", marginBottom: 20 },
  menuBtn: {
    background: "transparent",
    color: "#cbd5e1",
    border: "none",
    padding: 10,
    display: "flex",
    gap: 10,
    cursor: "pointer",
  },
  activeBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: 10,
    display: "flex",
    gap: 10,
    cursor: "pointer",
  },
  logoutBtn: {
    marginTop: "auto",
    background: "transparent",
    color: "#f87171",
    border: "none",
    padding: 10,
    cursor: "pointer",
  },
  main: { flex: 1, display: "flex", flexDirection: "column" },
  header: {
    height: 60,
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
  },
  toggle: { background: "none", border: "none", fontSize: 20 },
  profile: { position: "relative" },
  profileBox: {
    position: "absolute",
    right: 0,
    top: 40,
    background: "#fff",
    padding: 12,
    width: 200,
  },
  content: { padding: 20 },
  smallBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    cursor: "pointer",
  },
};
