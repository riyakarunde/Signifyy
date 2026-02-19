import mongoose from "mongoose";

const liveClassSchema = new mongoose.Schema({
  teacherName: String,
  subject: String,
  language: String,
  scheduledTime: Date,
  isLive: { type: Boolean, default: false }
});

export default mongoose.model("LiveClass", liveClassSchema);
