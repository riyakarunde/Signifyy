import React, { useState } from "react";

export default function AIChatbot() {
  const [showPopup, setShowPopup] = useState(true);

  return (
    <div style={styles.wrapper}>
      {/* HEADER */}
      <div style={styles.header}>
        <h2>🤖 Signify AI Chatbot</h2>
        <p style={{ color: "#fff", marginTop: 4 }}>
          (Future Scope Feature)
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div style={styles.chatBox}>
        <div style={styles.lockedBox}>
          🔒 This feature is under development
        </div>
      </div>

      {/* COMING SOON POPUP */}
      {showPopup && (
        <div style={styles.overlay}>
          <div style={styles.popup}>
            <h2>🚧 Coming Soon</h2>
            <p>
              AI Chatbot is planned as a <b>future enhancement</b>.
              <br />
              It will provide real-time multilingual assistance using AI.
            </p>
            <button
              style={styles.closeBtn}
              onClick={() => setShowPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    maxWidth: 600,
    margin: "30px auto",
    fontFamily: "Poppins, sans-serif",
    height: "70vh",
    border: "1px solid #e5e7eb",
    borderRadius: 15,
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    position: "relative",
  },
  header: {
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: 20,
    textAlign: "center",
    color: "#fff",
  },
  chatBox: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f9fafb",
    height: "100%",
  },
  lockedBox: {
    padding: 30,
    borderRadius: 12,
    background: "#eef2ff",
    color: "#4338ca",
    fontSize: 18,
    fontWeight: "600",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  popup: {
    background: "#fff",
    padding: 30,
    borderRadius: 15,
    width: "80%",
    maxWidth: 400,
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  closeBtn: {
    marginTop: 20,
    padding: "10px 20px",
    border: "none",
    borderRadius: 20,
    background: "#667eea",
    color: "#fff",
    fontSize: 16,
    cursor: "pointer",
  },
};
