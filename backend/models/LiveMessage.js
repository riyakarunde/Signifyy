import mongoose from "mongoose";

const liveMessageSchema = new mongoose.Schema(
  {
    teacher: String,
    message: String,
  },
  { timestamps: true }
);

export default mongoose.model("LiveMessage", liveMessageSchema);
