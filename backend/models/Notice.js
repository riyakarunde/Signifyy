import mongoose from "mongoose";

const noticeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    createdBy: { type: String, required: true },
    seenBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // students who have seen
  },
  { timestamps: true }
);

export default mongoose.model("Notice", noticeSchema);
