import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import connectDB from "./config/db.js";

/* ================= IMPORT ROUTES ================= */
import authRoutes from "./routes/authRoutes.js";
import noticeRoutes from "./routes/noticeRoutes.js";
import activityRoutes from "./routes/activity.js";
import adminRoutes from "./routes/adminRoutes.js";
import liveClassRoutes from "./routes/liveClassRoutes.js";
import voiceToTextRoutes from "./routes/voiceToTextRoutes.js";
import quizRoutes from "./routes/quizRoutes.js";
/* ================= USE ROUTES ================= */

/* ================= IMPORT MODELS ================= */
import Lecture from "./models/Lecture.js";
import LectureMessage from "./models/LectureMessage.js";
import ChatMessage from "./models/ChatMessage.js";
import textToSignRoutes from "./routes/textToSignRoutes.js";
/* ================= ENV ================= */
dotenv.config();
connectDB();

/* ================= EXPRESS ================= */
const app = express();
const server = http.createServer(app);

/* ================= SOCKET.IO ================= */
export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(express.json());

/* ================= ROUTES ================= */
app.use("/api/auth", authRoutes);
app.use("/api/activity", activityRoutes);
app.use("/api/notice", noticeRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/liveclass", liveClassRoutes);
app.use("/api/voice-to-text", voiceToTextRoutes);
app.use("/api/text-to-sign", textToSignRoutes);
app.use("/api/quiz", quizRoutes);
/* ================= GLOBAL LIVE CLASS ================= */
let currentLecture = null;

/* ================= SOCKET EVENTS ================= */
io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  /* ================= START LIVE CLASS ================= */
  socket.on("startLiveClass", async (data) => {
    currentLecture = await Lecture.create({
      teacher: "Teacher", // 🔒 fixed as per your requirement
      language: data.language,
      startedAt: new Date(),
    });

    io.emit("liveStarted", {
      lectureId: currentLecture._id,
      language: data.language,
      teacher: "Teacher",
    });
  });

  /* ================= TEACHER SPEECH ================= */
  socket.on("teacherSpeech", async (data) => {
    if (!currentLecture) return;

    const payload = {
      lectureId: currentLecture._id,
      teacher: "Teacher",
      message: data.message,
      language: data.language,
      time: new Date().toLocaleTimeString(),
      createdAt: new Date(),
    };

    // 🔊 SEND TO STUDENTS
    io.emit("liveSpeech", payload);

    // 💾 SAVE TO DB
    await LectureMessage.create(payload);
  });

  /* ================= CHAT ================= */
  socket.on("chatMessage", async (msg) => {
    if (!currentLecture) return;

    const chat = {
      lectureId: currentLecture._id,
      sender: msg.sender, // "Teacher" | "Student"
      message: msg.message,
      time: new Date().toLocaleTimeString(),
      createdAt: new Date(),
    };

    io.emit("chatMessage", chat);
    await ChatMessage.create(chat);
  });

  /* ================= STOP LIVE CLASS ================= */
  socket.on("stopLiveClass", async () => {
    if (currentLecture) {
      currentLecture.endedAt = new Date();
      await currentLecture.save();
      currentLecture = null;
    }

    io.emit("liveStopped");
  });

  /* ================= DISCONNECT ================= */
  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
  });
});

/* ================= ERROR HANDLING ================= */
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Server error" });
});

/* ================= START SERVER ================= */
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
