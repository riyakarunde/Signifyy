import express from "express";
import Lecture from "../models/Lecture.js";

const router = express.Router();

/* ================= GET ALL LECTURES ================= */
router.get("/lectures", async (req, res) => {
  const lectures = await Lecture.find()
    .select("startedAt language")
    .sort({ startedAt: -1 });

  res.json(lectures);
});

/* ================= GET LECTURE SPEECH ================= */
router.get("/lecture/:id", async (req, res) => {
  const lecture = await Lecture.findById(req.params.id);
  res.json(lecture.speeches);
});

export default router;
