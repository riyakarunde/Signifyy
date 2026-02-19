import { useEffect, useState } from "react";
import { socket } from "../../socket";

export default function LiveClass() {
  const [isLive, setIsLive] = useState(false);
  const [language, setLanguage] = useState("");
  const [liveText, setLiveText] = useState("");
  const [chat, setChat] = useState([]);
  const [message, setMessage] = useState("");

  /* ================= SOCKET LISTENERS ================= */
  useEffect(() => {
    socket.on("liveStarted", (data) => {
      setIsLive(true);
      setLanguage(data.language);
      setChat([]);
    });

    socket.on("liveSpeech", (data) => {
      setLiveText(data.message);
    });

    socket.on("chatMessage", (msg) => {
      setChat((prev) => [...prev, msg]);
    });

    socket.on("liveStopped", () => {
      setIsLive(false);
    });

    return () => socket.off();
  }, []);

  /* ================= CHAT ================= */
  const sendMessage = () => {
    if (!message.trim()) return;

    socket.emit("chatMessage", {
      sender: "Student",
      message,
      time: new Date().toLocaleTimeString(),
    });

    setMessage("");
  };

  return (
    <div>
      <h2>📡 Student Live Class</h2>

      {isLive ? (
        <>
          <p>LIVE | Language: {language}</p>

          <p><b>Teacher says:</b> {liveText}</p>

          <h3>Chat</h3>
          {chat.map((c, i) => (
            <p key={i}>
              <b>{c.sender} :</b> {c.message}
              <br />
              <small>{c.time}</small>
            </p>
          ))}

          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type message..."
          />
          <button onClick={sendMessage}>Send</button>
        </>
      ) : (
        <p>Waiting for teacher to start...</p>
      )}
    </div>
  );
}
