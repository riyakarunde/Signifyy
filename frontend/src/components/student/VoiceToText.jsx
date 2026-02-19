import React, { useState, useRef } from "react";

const VoiceToText = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [language, setLanguage] = useState("en");
  const [listening, setListening] = useState(false);
  const [texts, setTexts] = useState({ en: "", hi: "", mr: "" });

  const recognitionRef = useRef(null);

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  /* ================= SAVE TO DB ================= */
  const saveActivity = async (finalText) => {
    if (!finalText || !finalText.trim()) return;

    try {
      await fetch("http://localhost:5000/api/voice-to-text/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user: user._id,        // REQUIRED
          email: user.email,
          role: user.role,
          language: language,

          text: finalText,       // 🔥 REQUIRED FIELD
          feature: "voice-to-text",
          action: "SPEAK",
        }),
      });
    } catch (err) {
      console.error("❌ Save failed", err);
    }
  };

  /* ================= START ================= */
  const startRecognition = () => {
    if (recognitionRef.current) recognitionRef.current.stop();

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.lang =
      language === "en"
        ? "en-US"
        : language === "hi"
        ? "hi-IN"
        : "mr-IN";

    recognition.onresult = (event) => {
      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        }
      }

      if (finalTranscript) {
        setTexts((prev) => ({
          ...prev,
          [language]: prev[language] + finalTranscript + " ",
        }));

        saveActivity(finalTranscript); // ✅ saves correctly now
      }
    };

    recognition.start();
    recognitionRef.current = recognition;
    setListening(true);
  };

  /* ================= STOP ================= */
  const stopRecognition = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  /* ================= CLEAR ================= */
  const clearText = () => {
    setTexts((prev) => ({
      ...prev,
      [language]: "",
    }));
  };

  return (
    <div style={{ padding: 20, border: "1px solid #ccc", maxWidth: 600 }}>
      <h3>Voice to Text 🎤</h3>

      {/* LANGUAGE TOGGLE */}
      <div style={{ marginBottom: 10 }}>
        {["en", "hi", "mr"].map((l) => (
          <button
            key={l}
            onClick={() => setLanguage(l)}
            style={{
              marginRight: 8,
              background: language === l ? "#4caf50" : "#eee",
            }}
          >
            {l === "en" ? "English" : l === "hi" ? "Hindi" : "Marathi"}
          </button>
        ))}
      </div>

      {/* OUTPUT */}
      <textarea
        rows={5}
        cols={60}
        readOnly
        value={texts[language]}
        placeholder="Speak now..."
      />

      {/* CONTROLS */}
      <div style={{ marginTop: 10 }}>
        {!listening ? (
          <button onClick={startRecognition}>Start 🎤</button>
        ) : (
          <button onClick={stopRecognition}>Stop ⏹️</button>
        )}

        <button
          onClick={clearText}
          style={{ marginLeft: 10, background: "#f44336", color: "#fff" }}
        >
          Clear 🗑️
        </button>
      </div>
    </div>
  );
};

export default VoiceToText;
