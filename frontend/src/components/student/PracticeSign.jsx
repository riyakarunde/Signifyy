import { useState } from "react";
import axios from "axios";
import signImages from "../../utils/signImages";

/* ---------- Levels ---------- */
const levels = {
  easy: [..."ABCDEFGHIJK"],
  medium: [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"],
  hard: [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", "0","1","2","3","4","5","6","7","8","9"],
};

export default function PracticeSign() {
  const [level, setLevel] = useState("");
  const [question, setQuestion] = useState(null);
  const [answer, setAnswer] = useState("");
  const [wrong, setWrong] = useState(0);
  const [score, setScore] = useState(0);
  const [paused, setPaused] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  /* ---------- Start Quiz ---------- */
  const startQuiz = () => {
    resetStats();
    nextQuestion(level);
  };

  /* ---------- Next Question ---------- */
  const nextQuestion = (lvl) => {
    const items = levels[lvl];
    const random = items[Math.floor(Math.random() * items.length)];
    setQuestion(random);
  };

  /* ---------- Submit Answer ---------- */
  const submit = async () => {
    if (paused || !answer.trim()) return;

    let newScore = score;
    let newWrong = wrong;

    if (answer.toUpperCase() === String(question)) {
      setScore(++newScore);
    } else {
      setWrong(++newWrong);
      newWrong++;

      if (newWrong === 4) {
        alert("❌ Game Over");

        /* ---------- SAVE QUIZ DATA ---------- */
        try {
          await axios.post("http://localhost:5000/api/quiz", {
            email: user?.email,
            role: user?.role || "student",
            level: level,
            score: newScore,
          });
          console.log("✅ Quiz score saved!");
        } catch (err) {
          console.error("❌ Failed to save quiz", err);
        }

        cancelQuiz();
        return;
      }
    }

    setAnswer("");
    nextQuestion(level);
  };

  /* ---------- Controls ---------- */
  const pauseQuiz = () => setPaused(true);
  const resumeQuiz = () => setPaused(false);

  const retryQuiz = () => {
    resetStats();
    nextQuestion(level);
  };

  const cancelQuiz = () => {
    setLevel("");
    setQuestion(null);
    resetStats();
    setPaused(false);
  };

  const resetStats = () => {
    setScore(0);
    setWrong(0);
    setAnswer("");
  };

  return (
    <div style={container}>
      <h2>🧠 Sign Language Quiz</h2>

      {/* ---------- LEVEL SELECT ---------- */}
      {!question && (
        <div style={box}>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            style={select}
          >
            <option value="">Select Level</option>
            <option value="easy">Easy 🟢</option>
            <option value="medium">Medium 🟡</option>
            <option value="hard">Hard 🔴</option>
          </select>

          <button
            onClick={startQuiz}
            disabled={!level}
            style={btn(level)}
          >
            ▶ Start
          </button>
        </div>
      )}

      {/* ---------- QUIZ ---------- */}
      {question && (
        <div style={card}>
          <h3>Guess the Sign</h3>

          <img
            src={signImages[question]}
            alt={question}
            style={image}
          />

          <input
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !paused && answer.trim()) {
                submit();
              }
            }}
            disabled={paused}
            placeholder={paused ? "Quiz Paused" : "Enter answer"}
            style={input}
          />

          <button
            onClick={submit}
            disabled={paused}
            style={btn(true)}
          >
            Submit
          </button>

          <div style={stats}>
            <span>⭐ {score}</span>
            <span>❌ {wrong}/3</span>
          </div>

          {/* ---------- CONTROLS ---------- */}
          <div style={controlRow}>
            {!paused ? (
              <button onClick={pauseQuiz} style={controlBtn("#f59e0b")}>
                ⏸ Pause
              </button>
            ) : (
              <button onClick={resumeQuiz} style={controlBtn("#22c55e")}>
                ▶ Resume
              </button>
            )}

            <button onClick={retryQuiz} style={controlBtn("#3b82f6")}>
              🔄 Retry
            </button>

            <button onClick={cancelQuiz} style={controlBtn("#ef4444")}>
              ❌ Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- STYLES ---------- */

const container = {
  minHeight: "80vh",
  background: "linear-gradient(135deg,#e0f2fe,#f8fafc)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
};

const box = {
  background: "#fff",
  padding: "25px",
  borderRadius: "10px",
  width: "300px",
};

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  width: "320px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
};

const select = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
};

const image = {
  height: "200px",
  width: "180px",
  display: "block",
  margin: "15px auto",
};

const input = {
  width: "90%",
  padding: "9px",
  marginBottom: "10px",
};

const stats = {
  display: "flex",
  justifyContent: "space-between",
  fontWeight: "bold",
};

const controlRow = {
  display: "flex",
  gap: "8px",
  marginTop: "10px",
  justifyContent: "space-between",
};

const btn = (active) => ({
  width: "100%",
  padding: "10px",
  background: active ? "#2563eb" : "#94a3b8",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: active ? "pointer" : "not-allowed",
});

const controlBtn = (color) => ({
  padding: "6px 10px",
  background: color,
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  fontSize: "14px",
  cursor: "pointer",
});
