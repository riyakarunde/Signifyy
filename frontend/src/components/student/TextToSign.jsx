import { useState, useEffect } from "react";
import axios from "axios";

/* ================= SIGN IMAGES ================= */
import aImg from "../../assets/signs/A.jpg";
import bImg from "../../assets/signs/B.jpg";
import cImg from "../../assets/signs/C.jpg";
import dImg from "../../assets/signs/D.jpg";
import eImg from "../../assets/signs/E.jpg";
import fImg from "../../assets/signs/F.jpg";
import gImg from "../../assets/signs/G.jpg";
import hImg from "../../assets/signs/H.jpg";
import iImg from "../../assets/signs/I.jpg";
import jImg from "../../assets/signs/J.jpg";
import kImg from "../../assets/signs/K.jpg";
import lImg from "../../assets/signs/L.jpg";
import mImg from "../../assets/signs/M.jpg";
import nImg from "../../assets/signs/N.jpg";
import oImg from "../../assets/signs/O.jpg";
import pImg from "../../assets/signs/P.jpg";
import qImg from "../../assets/signs/Q.jpg";
import rImg from "../../assets/signs/R.jpg";
import sImg from "../../assets/signs/S.jpg";
import tImg from "../../assets/signs/T.jpg";
import uImg from "../../assets/signs/U.jpg";
import vImg from "../../assets/signs/V.jpg";
import wImg from "../../assets/signs/W.jpg";
import xImg from "../../assets/signs/X.jpg";
import yImg from "../../assets/signs/Y.jpg";
import zImg from "../../assets/signs/Z.jpg";

/* ================= IMAGE MAP ================= */
const signImages = {
  A: aImg, B: bImg, C: cImg, D: dImg, E: eImg,
  F: fImg, G: gImg, H: hImg, I: iImg, J: jImg,
  K: kImg, L: lImg, M: mImg, N: nImg, O: oImg,
  P: pImg, Q: qImg, R: rImg, S: sImg, T: tImg,
  U: uImg, V: vImg, W: wImg, X: xImg, Y: yImg, Z: zImg,
};

export default function TextToSign() {
  const [text, setText] = useState("");
  const [converted, setConverted] = useState([]);
  const [playing, setPlaying] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);

  const storedUser = JSON.parse(localStorage.getItem("user")) || {};

  /* ================= CONVERT TEXT ================= */
  useEffect(() => {
    setConverted(text.toUpperCase().split(""));
  }, [text]);

  /* ================= SAVE TO MONGODB ================= */
  const saveTextToSign = async (actionType, customText = text) => {
    if (!customText.trim()) return;

    try {
      await axios.post("http://localhost:5000/api/text-to-sign", {
        email: storedUser.email,
        name: `${storedUser.firstName} ${storedUser.lastName}`,
        role: storedUser.role || "student",
        inputText: customText,
        outputText: customText.toUpperCase(),
        language: "en",
        action: actionType,
      });

      console.log("✅ Saved:", actionType);
    } catch (error) {
      console.error("❌ Save failed:", error.response?.data || error.message);
    }
  };

  /* ================= HANDLERS ================= */
  const handleConvert = async () => {
    if (!text.trim()) return alert("Enter text first");
    await saveTextToSign("Converted");
    alert("✅ Converted & Saved");
  };

  const handlePlay = () => {
    if (!converted.length) return;
    setPlaying(true);
    saveTextToSign("Played Animation");
  };

  const handleClear = () => {
    const oldText = text; // 👈 save before clearing
    setText("");
    setConverted([]);
    setHighlightIndex(-1);
    setPlaying(false);

    saveTextToSign("Cleared", oldText);
  };

  /* ================= ANIMATION ================= */
  useEffect(() => {
    if (!playing) return;

    let i = 0;
    setHighlightIndex(0);

    const interval = setInterval(() => {
      i++;
      if (i >= converted.length) {
        clearInterval(interval);
        setPlaying(false);
        setHighlightIndex(-1);
      } else {
        setHighlightIndex(i);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [playing, converted]);

  /* ================= UI ================= */
  return (
    <>
      <div className="text-to-sign-container">
        <input
          type="text"
          placeholder="Enter text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="text-input"
        />

        <div className="button-group">
          <button onClick={handleConvert}>Convert & Save</button>
          <button onClick={handlePlay}>Play</button>
          <button onClick={handleClear}>Clear</button>
        </div>

        <div className="output-tiles">
          {converted.map((char, index) => (
            <div
              key={index}
              className={`sign-tile ${highlightIndex === index ? "highlight" : ""}`}
            >
              {char === " " ? (
                <span className="space">␣</span>
              ) : signImages[char] ? (
                <img src={signImages[char]} alt={char} />
              ) : null}
            </div>
          ))}
        </div>
      </div>

      {/* ================= STYLES ================= */}
      <style jsx>{`
        .text-to-sign-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 700px;
  margin: 20px auto;
  font-family: sans-serif;
}

.text-input {
  padding: 12px 18px;
  font-size: 18px;
  border: 2px solid #4caf50;
  border-radius: 8px;
  outline: none;
}

.button-group {
  display: flex;
  gap: 10px;
}

.button-group button {
  padding: 12px 22px;
  font-size: 16px;
  font-weight: 600;
  color: white;
  background: linear-gradient(135deg, #4caf50, #2e7d32);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.button-group button:hover {
  transform: scale(1.05);
  opacity: 0.9;
}

.output-tiles {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 40px;
}

.sign-tile {
  width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #e8f5e9;
  border: 2px solid #4caf50;
  border-radius: 10px;
  transition: transform 0.2s ease;
}

.sign-tile.highlight {
  transform: scale(1.3);
}

.sign-tile img {
  width: 90px;
  height: 90px;
  object-fit: contain;
}

.space {
  font-size: 26px;
  font-weight: bold;
}
      `}</style>
    </>
  );
}
