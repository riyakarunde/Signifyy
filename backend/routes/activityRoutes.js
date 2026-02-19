import express from "express";
import Activity from "../models/Activity.js";

const router = express.Router();

/* ================= SAVE ACTIVITY ================= */
router.post("/log", async (req, res) => {
  try {
    const {
      email,
      name,
      role,
      feature,
      sign = null,
      language = null,
      action = null,
    } = req.body;

    /* ❌ DO NOT STORE THESE FEATURES */
    if (
      feature === "AI Chatbot" ||
      feature === "Sign to Text"
    ) {
      return res.status(200).json({
        message: "Feature ignored (not stored)",
      });
    }

    /* ✅ CREATE ACTIVITY */
    const activity = new Activity({
      email,
      name,
      role,
      feature,
      sign,
      language,
      action,
    });

    await activity.save();

    res.status(201).json({
      message: "Activity stored successfully",
    });
  } catch (err) {
    console.error("Activity save error:", err);
    res.status(500).json({
      message: "Failed to save activity",
    });
  }
});

/* ================= GET USER ACTIVITY ================= */
router.get("/user/:email", async (req, res) => {
  try {
    const activities = await Activity.find({
      email: req.params.email,
    }).sort({ createdAt: -1 });

    res.json(activities);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch activity",
    });
  }
});

/* ================= GET ALL ACTIVITY (ADMIN) ================= */
router.get("/all", async (req, res) => {
  try {
    const activities = await Activity.find().sort({ createdAt: -1 });
    res.json(activities);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch all activities",
    });
  }
});

export default router;
