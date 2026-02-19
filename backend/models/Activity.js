import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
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
      type: String, // Learn Signs, Practice, Quiz, etc.
      required: true,
    },

    /* ================= OPTIONAL (LEARN SIGNS) ================= */
    sign: {
      type: String, // A, B, 1, 2
      default: null,
    },

    language: {
      type: String, // en / hi / mr
      enum: ["en", "hi", "mr"],
      default: null,
    },

    action: {
      type: String, // Viewed, Pronounced, Practiced
      default: null,
    },
  },
  {
    timestamps: true, // createdAt & updatedAt automatically
  }
);

export default mongoose.model("Activity", activitySchema);
