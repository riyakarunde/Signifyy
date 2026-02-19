import { useState, useEffect } from "react";
import LearnSigns from "../components/student/LearnSigns";
import AIChatbot from "../components/student/AIChatbot";
import SignToText from "../components/student/SignToText";
import TextToSign from "../components/student/TextToSign";
import VoiceToText from "../components/student/VoiceToText";
import PracticeSign from "../components/student/PracticeSign";
import LiveClass from "../components/student/LiveClass";
import Notices from "../components/student/Notices";
import axios from "axios";

import {
  FaUserCircle,
  FaBook,
  FaKeyboard,
  FaMicrophone,
  FaQuestionCircle,
  FaChalkboardTeacher,
  FaRobot,
  FaNewspaper,
  FaSignOutAlt,
  FaEdit,
  FaSave,
  FaHandPaper,
} from "react-icons/fa";

/* ================= MENU ================= */
const menuItems = [
  { key: "learn", label: "Learn Signs", icon: <FaBook /> },
  { key: "sign", label: "Sign to Text", icon: <FaHandPaper /> },
  { key: "text", label: "Text to Sign", icon: <FaKeyboard /> },
  { key: "voice", label: "Voice to Text", icon: <FaMicrophone /> },
  { key: "practice", label: "Practice", icon: <FaQuestionCircle /> },
  { key: "live", label: "Live Class", icon: <FaChalkboardTeacher /> },
  { key: "chatbot", label: "AI Chatbot", icon: <FaRobot /> },
  { key: "notices", label: "Notices", icon: <FaNewspaper /> },
];

/* ================= LOG ACTIVITY TO DB ================= */
const logActivity = async ({ userId, firstName, lastName, email, role, feature }) => {
  try {
    await axios.post("http://localhost:5000/api/activity/log", {
      userId,
      firstName,
      lastName,
      email,
      role,
      feature,
    });
  } catch (err) {
    console.error("Failed to log activity:", err);
  }
};

export default function StudentDashboard() {
  const [active, setActive] = useState("learn");
  const [showProfile, setShowProfile] = useState(false);

  /* ================= USER ================= */
  const storedUser = JSON.parse(localStorage.getItem("user")) || {};
  const [user, setUser] = useState({
    id: storedUser._id,
    firstName: storedUser.firstName || " ",
    lastName: storedUser.lastName || " ",
    email: storedUser.email || " ",
    role: "student",
  });

  const [tempUser, setTempUser] = useState(user);
  const [edit, setEdit] = useState({
    firstName: false,
    lastName: false,
    email: false,
  });

  /* ================= ACTIVITY LOGGING ================= */
  useEffect(() => {
    logActivity({
      userId: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: "student",
      feature: `Opened ${menuItems.find(m => m.key === active)?.label}`,
    });
  }, [active]);

  /* ================= SAVE PROFILE ================= */
  const saveProfile = async () => {
    if (!tempUser.firstName || !tempUser.lastName || !tempUser.email) {
      alert("❌ All fields required");
      return;
    }

    localStorage.setItem("user", JSON.stringify(tempUser));
    setUser(tempUser);
    setEdit({ firstName: false, lastName: false, email: false });
    setShowProfile(false);

    await logActivity({
      userId: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: "student",
      feature: "Updated profile",
    });

    alert("✅ Profile updated");
  };

  const renderContent = () => {
    switch (active) {
      case "learn": return <LearnSigns />;
      case "sign": return <SignToText />;
      case "text": return <TextToSign />;
      case "voice": return <VoiceToText />;
      case "practice": return <PracticeSign />;
      case "live": return <LiveClass />;
      case "chatbot": return <AIChatbot />;
      case "notices": return <Notices />;
      default: return null;
    }
  };

  return (
    <div style={styles.container}>
      {/* ================= SIDEBAR ================= */}
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>🎓 Student</h2>

        {menuItems.map(item => (
          <button
            key={item.key}
            onClick={() => setActive(item.key)}
            style={{
              ...styles.menuItem,
              background: active === item.key ? "#2563eb" : "transparent",
              color: active === item.key ? "#fff" : "#cbd5e1",
            }}
          >
            {item.icon} <span>{item.label}</span>
          </button>
        ))}

        <button
          style={{ ...styles.menuItem, marginTop: "auto", color: "#f87171" }}
          onClick={async () => {
            await logActivity({
              userId: user.id,
              firstName: user.firstName,
              lastName: user.lastName,
              email: user.email,
              role: "student",
              feature: "Logged out",
            });
            localStorage.clear();
            window.location.href = "/login";
          }}
        >
          <FaSignOutAlt /> Logout
        </button>
      </aside>

      {/* ================= MAIN ================= */}
      <main style={styles.main}>
        <header style={styles.header}>
          <h3>{menuItems.find(m => m.key === active)?.label}</h3>

          <div style={styles.profile} onClick={() => setShowProfile(!showProfile)}>
            <FaUserCircle size={28} />
            <span>{user.firstName} {user.lastName}</span>
          </div>

          {showProfile && (
            <div style={styles.dropdown}>
              {["firstName", "lastName", "email"].map(field => (
                <div key={field} style={styles.row}>
                  <strong>{field}:</strong>

                  {edit[field] ? (
                    <input
                      value={tempUser[field]}
                      onChange={e => setTempUser({ ...tempUser, [field]: e.target.value })}
                      style={styles.input}
                    />
                  ) : (
                    <span>{user[field]}</span>
                  )}

                  <FaEdit
                    style={styles.icon}
                    onClick={() => setEdit({ ...edit, [field]: !edit[field] })}
                  />
                </div>
              ))}

              <button style={styles.saveBtn} onClick={saveProfile}>
                <FaSave /> Save
              </button>
            </div>
          )}
        </header>

        <section style={styles.content}>{renderContent()}</section>
      </main>
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  container: { display: "flex", height: "100vh", background: "#f3f4f6" },
  sidebar: {
    width: 230,
    background: "#111827",
    color: "#fff",
    padding: 15,
    display: "flex",
    flexDirection: "column",
  },
  logo: { textAlign: "center", marginBottom: 20 },
  menuItem: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px",
    border: "none",
    cursor: "pointer",
    borderRadius: 6,
    marginBottom: 6,
  },
  main: { flex: 1, display: "flex", flexDirection: "column" },
  header: {
    height: 60,
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
    position: "relative",
  },
  profile: { display: "flex", alignItems: "center", gap: 8, cursor: "pointer" },
  dropdown: {
    position: "absolute",
    top: 60,
    right: 20,
    background: "#fff",
    padding: 15,
    width: 280,
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    borderRadius: 8,
  },
  row: {
    display: "grid",
    gridTemplateColumns: "90px 1fr 20px",
    gap: 6,
    fontSize: 14,
  },
  input: { padding: 4 },
  icon: { cursor: "pointer" },
  saveBtn: {
    width: "100%",
    padding: 8,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 6,
  },
  content: { padding: 20 },
};
