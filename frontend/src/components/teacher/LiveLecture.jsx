import { useEffect, useRef, useState } from "react";
import { socket } from "../../socket";

export default function LiveLecture() {
  const [isLive, setIsLive] = useState(false);
  const [language, setLanguage] = useState("en-US");
  const [liveText, setLiveText] = useState("");
  const [chat, setChat] = useState([]);
  const [message, setMessage] = useState("");

  const recognitionRef = useRef(null);

  /* ================= SOCKET LISTENERS ================= */
  useEffect(() => {
    socket.on("liveStarted", () => setIsLive(true));

    socket.on("liveSpeech", (data) => {
      setLiveText(data.message);
    });

    socket.on("chatMessage", (msg) => {
      setChat((prev) => [...prev, msg]);
    });

    socket.on("liveStopped", () => {
      stopRecognition();
      setIsLive(false);
    });

    return () => socket.off();
  }, []);

  /* ================= SPEECH ================= */
  const startRecognition = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.continuous = true;

    recognition.onresult = (e) => {
      const text = e.results[e.results.length - 1][0].transcript;
      socket.emit("teacherSpeech", { message: text });
    };

    recognition.start();
    recognitionRef.current = recognition;
  };

  const stopRecognition = () => recognitionRef.current?.stop();

  /* ================= LIVE ================= */
  const startLive = () => {
    socket.emit("startLiveClass", { language });
    startRecognition();
  };

  const stopLive = () => socket.emit("stopLiveClass");

  /* ================= CHAT ================= */
  const sendMessage = () => {
    if (!message.trim()) return;

    socket.emit("chatMessage", {
      sender: "Teacher",
      message,
      time: new Date().toLocaleTimeString(),
    });

    setMessage("");
  };

  return (
    <div>
      <h2>🎤 Teacher Live Class</h2>

      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        <option value="en-US">English</option>
        <option value="hi-IN">Hindi</option>
        <option value="mr-IN">Marathi</option>
      </select>

      <br /><br />

      {!isLive ? (
        <button onClick={startLive}>Start Live</button>
      ) : (
        <button onClick={stopLive}>Stop Live</button>
      )}

      {isLive && (
        <>
          <p><b>Live Speech:</b> {liveText}</p>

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
      )}
    </div>
  );
}
