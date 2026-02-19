import express from "express";
import Notice from "../models/Notice.js";

const router = express.Router();

/* ================= CREATE NOTICE ================= */
router.post("/create", async (req, res) => {
  try {
    const { title, content, createdBy } = req.body;
    const newNotice = new Notice({ title, content, createdBy });
    await newNotice.save();
    res.status(201).json({ success: true, notice: newNotice });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* ================= GET ALL NOTICES ================= */
router.get("/all", async (req, res) => {
  try {
    const notices = await Notice.find().sort({ createdAt: -1 });
    res.json(notices);
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* ================= EDIT NOTICE ================= */
router.put("/edit/:id", async (req, res) => {
  try {
    const { title, content } = req.body;
    const notice = await Notice.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true }
    );
    res.json({ success: true, notice });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* ================= DELETE NOTICE ================= */
router.delete("/delete/:id", async (req, res) => {
  try {
    await Notice.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Notice deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

/* ================= MARK AS SEEN ================= */
router.put("/seen/:id", async (req, res) => {
  try {
    const { studentId } = req.body;
    const notice = await Notice.findById(req.params.id);
    if (!notice.seenBy.includes(studentId)) {
      notice.seenBy.push(studentId);
      await notice.save();
    }
    res.json({ success: true, notice });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
