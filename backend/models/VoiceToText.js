import mongoose from "mongoose";

const voiceToTextSchema = new mongoose.Schema(
  {
    /* USER INFO */
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["student", "teacher", "admin"],
      default: "student",
    },

    /* VOICE DATA */
    language: {
      type: String,
      enum: ["en", "hi", "mr"],
      required: true,
    },

    text: {
      type: String,
      required: true, // 🔥 VERY IMPORTANT
      trim: true,
    },

    feature: {
      type: String,
      default: "voice-to-text",
    },

    action: {
      type: String,
      default: "SPEAK",
    },
  },
  { timestamps: true }
);

export default mongoose.model("VoiceToText", voiceToTextSchema);
