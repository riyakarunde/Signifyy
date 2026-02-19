import { useState, useEffect } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const socket = io("http://localhost:5000");

export default function TeacherNotices() {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const teacherName = `${storedUser.firstName} ${storedUser.lastName}`;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notices, setNotices] = useState([]);
  const [editId, setEditId] = useState(null);
  const [students, setStudents] = useState([]);

  // 🔊 Play sound alert
  const playSound = () => {
    const audio = new Audio("/notification.mp3"); // Put in public folder
    audio.play().catch((err) => console.error(err));
  };

  // Fetch all notices
  const fetchNotices = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notice/all");
      setNotices(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/students");
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotices();
    fetchStudents();

    socket.on("newNotice", (notice) => {
      setNotices((prev) => [notice, ...prev]);
      toast.success(`📝 New Notice: ${notice.title}`, { icon: "✅" });
      playSound();
    });

    return () => socket.off("newNotice");
  }, []);

  const handleSubmit = async () => {
    if (!title || !content) return alert("Please fill title and content");

    try {
      if (editId) {
        // Edit notice
        const res = await axios.put(
          `http://localhost:5000/api/notice/edit/${editId}`,
          { title, content }
        );
        const updatedNotice = res.data.notice;
        setNotices(
          notices.map((n) => (n._id === updatedNotice._id ? updatedNotice : n))
        );
        toast.info("Notice updated successfully");
        setEditId(null);
      } else {
        // Create notice
        const res = await axios.post("http://localhost:5000/api/notice/create", {
          title,
          content,
          createdBy: teacherName,
        });

        const newNotice = res.data.notice;
        socket.emit("newNotice", newNotice); // Notify students
        setNotices([newNotice, ...notices]);

        toast.success("Notice created and sent to students");
        playSound();
      }

      setTitle("");
      setContent("");
    } catch (err) {
      console.error(err);
      toast.error("Failed to create/update notice");
    }
  };

  const handleEdit = (notice) => {
    setTitle(notice.title);
    setContent(notice.content);
    setEditId(notice._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/notice/delete/${id}`);
      setNotices(notices.filter((n) => n._id !== id));
      toast.warn("Notice deleted");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete notice");
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: "auto", padding: 20 }}>
      <h2>{editId ? "Edit Notice" : "Create Notice"}</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: "100%", marginBottom: "5px", padding: "5px" }}
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{ width: "100%", height: "80px", padding: "5px" }}
      />
      <button onClick={handleSubmit} style={{ margin: "5px 0" }}>
        {editId ? "Update" : "Create"}
      </button>

      <h3>All Notices</h3>
      {notices.map((n) => {
        const totalStudents = students.length;
        const seenByCount = n.seenBy?.length || 0;

        return (
          <div
            key={n._id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              margin: "10px 0",
              borderRadius: "5px",
            }}
          >
            <h4>{n.title}</h4>
            <p>{n.content}</p>
            <small>
              By: {n.createdBy} | {new Date(n.createdAt).toLocaleString()}
            </small>
            <div>
              Seen by: {seenByCount}/{totalStudents}
            </div>

            <div style={{ marginTop: "5px" }}>
              <button onClick={() => handleEdit(n)} style={{ marginRight: "5px" }}>
                Edit
              </button>
              <button onClick={() => handleDelete(n._id)}>Delete</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
