import mongoose from "mongoose";

const speechSchema = new mongoose.Schema({
  message: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const lectureSchema = new mongoose.Schema({
  teacher: String,
  language: String,
  startedAt: Date,
  endedAt: Date,

  speeches: [speechSchema], // ✅ STORE TEACHER SPEECH
});

export default mongoose.model("Lecture", lectureSchema);
