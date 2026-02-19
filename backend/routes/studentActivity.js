import mongoose from "mongoose";

const studentActivitySchema = new mongoose.Schema({
  studentEmail: {
    type: String,
    required: true,
  },
  activityType: {
    type: String,
    required: true, // "VOICE_TO_TEXT"
  },
  language: {
    type: String, // en / hi / mr
  },
  text: {
    type: String, // spoken text
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("StudentActivity", studentActivitySchema);
