import TextToSign from "../models/TextToSign.js";

export const saveTextToSign = async (req, res) => {
  try {
    console.log("📥 Text to Sign Data:", req.body);

    const data = new TextToSign(req.body);
    await data.save();

    res.status(201).json({
      success: true,
      message: "Text to Sign saved successfully",
      data,
    });
  } catch (error) {
    console.error("❌ Text to Sign save error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to save Text to Sign data",
      error: error.message,
    });
  }
};
