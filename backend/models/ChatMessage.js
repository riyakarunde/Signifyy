import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  lectureId: mongoose.Schema.Types.ObjectId,
  userId: mongoose.Schema.Types.ObjectId,
  role: String,
  name: String,
  message: String,
  time: String,
  createdAt: Date,
});

export default mongoose.model("ChatMessage", chatSchema);
