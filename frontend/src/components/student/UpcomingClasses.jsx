import { useEffect, useState } from "react";
import axios from "axios";

export default function UpcomingClasses() {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/liveclass")
      .then((res) => setClasses(res.data));
  }, []);

  return (
    <div>
      <h3>📅 Upcoming Live Classes</h3>

      {classes.length === 0 && <p>No upcoming classes</p>}

      {classes.map((c) => (
        <div key={c._id}>
          <strong>{c.subject}</strong>
          <br />
          🕒 {new Date(c.scheduledTime).toLocaleString()}
          <br />
          🌐 {c.language}
          <hr />
        </div>
      ))}
    </div>
  );
}
