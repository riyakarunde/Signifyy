import QuizActivity from "../models/QuizActivity.js";

export const saveQuizActivity = async (req, res) => {
  try {
    const { email, role, level, score } = req.body;

    if (!email || !level || score === undefined) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const doc = await QuizActivity.create({
      email,
      role,
      level,
      score,
    });

    console.log("✅ Quiz saved:", doc);

    res.status(201).json({ success: true, data: doc });
  } catch (err) {
    console.error("❌ Quiz save error:", err);
    res.status(500).json({ error: err.message });
  }
};
