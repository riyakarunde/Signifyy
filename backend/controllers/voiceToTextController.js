import VoiceToText from "../models/VoiceToText.js";

export const saveVoiceToText = async (req, res) => {
  try {
    const { user, email, role, language, text, feature, action } = req.body;

    /* VALIDATION */
    if (!user || !email || !language || !text) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const entry = new VoiceToText({
      user,
      email,
      role,
      language,
      text,
      feature,
      action,
    });

    await entry.save();

    console.log("✅ Voice-to-text saved:", text);

    res.status(201).json({
      success: true,
      message: "Voice to text saved successfully",
    });
  } catch (error) {
    console.error("❌ Save error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
