import React, { useState } from "react";

// Map keywords to GIFs for sign language
const gestureMap = {
  hello: "https://i.imgur.com/5r5Q8bV.gif",
  thank: "https://i.imgur.com/xwQ0e4P.gif",
  yes: "https://i.imgur.com/7m0a3eB.gif",
  no: "https://i.imgur.com/n1T5f3D.gif",
  love: "https://i.imgur.com/L5xE9wT.gif",
  sign: "https://i.imgur.com/ZGk4S6X.gif"
};

export default function SignGesture({ word }) {
  const [showGif, setShowGif] = useState(false);
  const lower = word.toLowerCase();

  if (!gestureMap[lower]) return null;

  return (
    <span style={{ display: "inline-block", marginLeft: "5px", cursor: "pointer" }}>
      <span
        onClick={() => setShowGif(!showGif)}
        style={{ fontSize: "18px", userSelect: "none" }}
      >
        🤟
      </span>
      {showGif && (
        <img
          src={gestureMap[lower]}
          alt={word}
          style={{ width: "60px", height: "60px", marginLeft: "5px", verticalAlign: "middle" }}
        />
      )}
    </span>
  );
}
