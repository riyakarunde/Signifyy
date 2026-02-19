import { useState, useEffect } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Connect to Socket.IO server
const socket = io("http://localhost:5000");

export default function Notices() {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const studentId = storedUser?._id;

  const [notices, setNotices] = useState([]);

  // Sound alert
  const playSound = () => {
    const audio = new Audio("/notification.mp3"); // Put a notification.mp3 in public folder
    audio.play();
  };

  // Fetch all notices
  const fetchNotices = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notice/all");
      setNotices(res.data);
    } catch (err) {
      console.error("Error fetching notices:", err);
    }
  };

  // Mark notice as seen
  const markAsSeen = async (notice) => {
    if (!notice.seenBy?.includes(studentId)) {
      try {
        await axios.put(
          `http://localhost:5000/api/notice/seen/${notice._id}`,
          { studentId }
        );
        setNotices((prev) =>
          prev.map((n) =>
            n._id === notice._id
              ? { ...n, seenBy: [...(n.seenBy || []), studentId] }
              : n
          )
        );
      } catch (err) {
        console.error(err);
      }
    }
  };

  useEffect(() => {
    fetchNotices();

    // Listen for new notices from Socket.IO
    socket.on("newNotice", (notice) => {
      setNotices((prev) => [notice, ...prev]);
      toast.info(`📢 New Notice: ${notice.title}`);
      playSound();
    });

    return () => socket.off("newNotice");
  }, []);

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20 }}>
      <h2>📝 Notices</h2>

      {notices.length === 0 ? (
        <p>No notices yet.</p>
      ) : (
        notices.map((n) => {
          const unread = !n.seenBy?.includes(studentId);
          const seenCount = n.seenBy?.length || 0;

          return (
            <div
              key={n._id}
              onClick={() => markAsSeen(n)}
              style={{
                border: "1px solid #ccc",
                padding: 10,
                margin: "10px 0",
                borderRadius: 5,
                position: "relative",
                cursor: "pointer",
                background: unread ? "#fef3c7" : "#fff", // highlight unread
              }}
            >
              {/* Red dot for unread */}
              {unread && (
                <span
                  style={{
                    width: 10,
                    height: 10,
                    background: "red",
                    borderRadius: "50%",
                    position: "absolute",
                    top: 10,
                    right: 10,
                  }}
                ></span>
              )}

              <h4>{n.title}</h4>
              <p>{n.content}</p>
              <small>
                By: {n.createdBy} | {new Date(n.createdAt).toLocaleString()} |{" "}
                Seen by: {seenCount}
              </small>
            </div>
          );
        })
      )}

      <ToastContainer position="top-right" autoClose={5000} />
    </div>
  );
}
