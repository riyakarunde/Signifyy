import { useState, useEffect, useRef } from "react";
import axios from "axios";

/* ================= DATA ================= */
const alphabets = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
const numbers = [...Array(10).keys()];

/* ================= IMAGE IMPORTS ================= */
import A from "../../assets/signs/A.jpg";
import B from "../../assets/signs/B.jpg";
import C from "../../assets/signs/C.jpg";
import D from "../../assets/signs/D.jpg";
import E from "../../assets/signs/E.jpg";
import F from "../../assets/signs/F.jpg";
import G from "../../assets/signs/G.jpg";
import H from "../../assets/signs/H.jpg";
import I from "../../assets/signs/I.jpg";
import J from "../../assets/signs/J.jpg";
import K from "../../assets/signs/K.jpg";
import L from "../../assets/signs/L.jpg";
import M from "../../assets/signs/M.jpg";
import N from "../../assets/signs/N.jpg";
import O from "../../assets/signs/O.jpg";
import P from "../../assets/signs/P.jpg";
import Q from "../../assets/signs/Q.jpg";
import R from "../../assets/signs/R.jpg";
import S from "../../assets/signs/S.jpg";
import T from "../../assets/signs/T.jpg";
import U from "../../assets/signs/U.jpg";
import V from "../../assets/signs/V.jpg";
import W from "../../assets/signs/W.jpg";
import X from "../../assets/signs/X.jpg";
import Y from "../../assets/signs/Y.jpg";
import Z from "../../assets/signs/Z.jpg";

import zero from "../../assets/signs/0.jpg";
import one from "../../assets/signs/1.jpg";
import two from "../../assets/signs/2.jpg";
import three from "../../assets/signs/3.jpg";
import four from "../../assets/signs/4.jpg";
import five from "../../assets/signs/5.jpg";
import six from "../../assets/signs/6.jpg";
import seven from "../../assets/signs/7.jpg";
import eight from "../../assets/signs/8.jpg";
import nine from "../../assets/signs/9.jpg";

/* ================= IMAGE MAP ================= */
const imageMap = {
  A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z,
  0: zero, 1: one, 2: two, 3: three, 4: four,
  5: five, 6: six, 7: seven, 8: eight, 9: nine,
};

/* ================= NUMBER WORDS ================= */
const numberWords = {
  en: ["Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine"],
  hi: ["शून्य","एक","दो","तीन","चार","पाँच","छह","सात","आठ","नौ"],
  mr: ["शून्य","एक","दोन","तीन","चार","पाच","सहा","सात","आठ","नऊ"],
};

export default function LearnSigns() {
  const [tab, setTab] = useState("letters");
  const [index, setIndex] = useState(null);
  const [language, setLanguage] = useState("en");
  const [mute, setMute] = useState(false);
  const startX = useRef(0);

  const signs = tab === "letters" ? alphabets : numbers;

  /* ================= USER ================= */
  const storedUser = JSON.parse(localStorage.getItem("user")) || {};
  const userEmail = storedUser.email || "unknown@example.com";
  const userName = `${storedUser.firstName || "Unknown"} ${storedUser.lastName || ""}`;
  const userRole = storedUser.role || "student";

  /* ================= ACTIVITY LOGGER ================= */
  const logActivity = async ({ action, sign = null, lang = null }) => {
    try {
      await axios.post("http://localhost:5000/api/activity/log", {
        email: userEmail,
        name: userName,
        role: userRole,
        feature: "Learn Signs",
        sign,
        language: lang,
        action,
      });
    } catch (err) {
      console.error("Activity logging failed:", err);
    }
  };

  /* ================= OPEN / CLOSE ================= */
  const open = (i) => {
    setIndex(i);
    logActivity({ action: "view", sign: signs[i], lang: language });
    setTimeout(() => speak(signs[i]), 200);
  };

  const close = () => {
    window.speechSynthesis.cancel();
    setIndex(null);
  };

  const prev = () => setIndex(i => (i > 0 ? i - 1 : signs.length - 1));
  const next = () => setIndex(i => (i < signs.length - 1 ? i + 1 : 0));

  /* ================= VOICE ================= */
  const speak = (value) => {
    if (mute || !window.speechSynthesis) return;

    window.speechSynthesis.cancel();

    const text =
      typeof value === "number"
        ? numberWords[language][value]
        : value;

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = language === "hi" ? "hi-IN" : language === "mr" ? "mr-IN" : "en-US";
    utter.rate = 0.7;

    window.speechSynthesis.speak(utter);

    logActivity({ action: "pronounce", sign: value, lang: language });
  };

  /* ================= TAB SWITCH ================= */
  useEffect(() => {
    logActivity({ action: `switch-${tab}` });
  }, [tab]);

  /* ================= KEYBOARD ================= */
  useEffect(() => {
    const key = (e) => {
      if (index !== null) {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
        if (e.key === "Escape") close();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [index]);

  /* ================= SWIPE ================= */
  const touchStart = (e) => (startX.current = e.touches[0].clientX);
  const touchEnd = (e) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 50) next();
    if (diff < -50) prev();
  };

  return (
    <>
      <h2 style={title}>📘 Learn Signs</h2>

      <div style={tabs}>
        <button style={tabBtn(tab === "letters")} onClick={() => setTab("letters")}>A–Z</button>
        <button style={tabBtn(tab === "numbers")} onClick={() => setTab("numbers")}>0–9</button>
      </div>

      <div style={grid}>
        {signs.map((s, i) => (
          <button key={s} style={card} onClick={() => open(i)}>{s}</button>
        ))}
      </div>

      {index !== null && (
        <div style={overlay} onClick={close}>
          <div
            style={modal}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={touchStart}
            onTouchEnd={touchEnd}
          >
            <h3>Sign: {signs[index]}</h3>

            <div style={controls}>
              <select
                value={language}
                onChange={(e) => {
                  setLanguage(e.target.value);
                  logActivity({ action: "change-language", sign: signs[index], lang: e.target.value });
                }}
                style={select}
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="mr">Marathi</option>
              </select>

              <button
                style={muteBtn}
                onClick={() => {
                  setMute(!mute);
                  logActivity({ action: mute ? "unmute" : "mute", sign: signs[index], lang: language });
                }}
              >
                {mute ? "🔇 Muted" : "🔊 Sound"}
              </button>
            </div>

            <img src={imageMap[signs[index]]} alt={signs[index]} style={img} />

            <button style={speakBtn} onClick={() => speak(signs[index])}>🔊 Pronounce</button>

            <div style={nav}>
              <button style={navBtn} onClick={prev}>◀ Prev</button>
              <button style={navBtn} onClick={next}>Next ▶</button>
            </div>

            <button style={closeBtn} onClick={close}>✖</button>
          </div>
        </div>
      )}
    </>
  );
}

/* ================= STYLES ================= */
const title = { marginBottom: 10, color: "#1e293b" };
const tabs = { display: "flex", gap: 10, marginBottom: 15 };
const tabBtn = (active) => ({
  padding: "8px 16px",
  borderRadius: 6,
  border: "none",
  cursor: "pointer",
  background: active ? "#2563eb" : "#e5e7eb",
  color: active ? "#fff" : "#111",
  fontWeight: 600,
});
const grid = { display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 10 };
const card = {
  padding: 15,
  fontSize: 18,
  cursor: "pointer",
  borderRadius: 8,
  border: "2px solid #2563eb",
  background: "#eff6ff",
  fontWeight: 600,
};
const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.7)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};
const modal = {
  background: "#fff",
  padding: 20,
  borderRadius: 12,
  width: 320,
  textAlign: "center",
  position: "relative",
};
const controls = { display: "flex", justifyContent: "space-between", marginBottom: 8 };
const select = { padding: 6, borderRadius: 6 };
const muteBtn = {
  padding: "6px 10px",
  border: "none",
  borderRadius: 6,
  background: "#334155",
  color: "#fff",
  cursor: "pointer",
};
const img = { width: "100%", height: 260, objectFit: "contain", marginBottom: 8 };
const speakBtn = {
  marginBottom: 10,
  padding: "8px 14px",
  background: "#16a34a",
  color: "#fff",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
  fontWeight: 600,
};
const nav = { display: "flex", justifyContent: "space-between" };
const navBtn = {
  padding: "8px 14px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
};
const closeBtn = {
  position: "absolute",
  top: 10,
  right: 10,
  background: "transparent",
  border: "none",
  fontSize: 22,
  cursor: "pointer",
  color: "#ef4444",
};
