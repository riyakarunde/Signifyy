import mongoose from "mongoose";

const textToSignSchema = new mongoose.Schema(
  {
    /* ================= USER INFO ================= */
    email: {
      type: String,
      required: true,
      trim: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    role: {
      type: String,
      enum: ["student", "teacher", "admin"],
      default: "student",
    },

    /* ================= FEATURE INFO ================= */
    feature: {
      type: String,
      default: "Text to Sign",
    },

    /* ================= TEXT TO SIGN DATA ================= */
    inputText: {
      type: String,
      required: true, // e.g. "hello"
    },

    outputText: {
      type: String,
      required: true, // e.g. "HELLO"
    },

    language: {
      type: String,
      enum: ["en", "hi", "mr"],
      default: "en",
    },

    action: {
      type: String, // Converted, Played Animation, Cleared
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * 👇 THIRD PARAMETER FIXES COLLECTION NAME
 * MongoDB Collection → text_to_sign
 */
export default mongoose.model(
  "TextToSign",
  textToSignSchema,
  "text_to_sign"
);
