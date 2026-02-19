import mongoose from "mongoose";

const lectureMessageSchema = new mongoose.Schema({
  lectureId: mongoose.Schema.Types.ObjectId,
  teacher: String,
  message: String,
  language: String,
  createdAt: Date,
});

export default mongoose.model("LectureMessage", lectureMessageSchema);
