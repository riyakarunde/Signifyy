import mongoose from "mongoose";

const quizActivitySchema = new mongoose.Schema(
  {
    email: { type: String, required: true },
    role: { type: String, default: "student" },
    feature: { type: String, default: "Practice Sign" },
    action: { type: String, default: "Quiz Finished" },
    level: { type: String, required: true },
    score: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("QuizActivity", quizActivitySchema);
