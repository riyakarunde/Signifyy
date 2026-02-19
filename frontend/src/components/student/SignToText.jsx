import React, { useState, useEffect } from "react";

export default function SignToText() {
  const [showPopup, setShowPopup] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(false), 5000); // Auto-close after 5s
    return () => clearTimeout(timer);
  }, []);

  if (!showPopup) return null;

  return (
    <>
      <div className="popup-overlay">
        <div className="popup">
          <h2>🚧 Coming Soon</h2>
          <p>
            Sign To Text feature is under development.
            <br />
            We’re working hard to bring this functionality soon!
          </p>
          <button className="close-btn" onClick={() => setShowPopup(false)}>
            Close
          </button>
        </div>
      </div>

      {/* Internal CSS */}
      <style jsx>{`
        .popup-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          animation: fadeIn 0.3s ease;
        }

        .popup {
          background: #fff;
          padding: 30px;
          border-radius: 15px;
          width: 80%;
          max-width: 400px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          font-family: "Poppins", sans-serif;
          animation: slideUp 0.3s ease;
        }

        .popup h2 {
          margin-bottom: 10px;
        }

        .popup p {
          font-size: 16px;
          line-height: 1.4;
          color: #333;
        }

        .close-btn {
          margin-top: 20px;
          padding: 10px 20px;
          border: none;
          border-radius: 20px;
          background: #667eea;
          color: #fff;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .close-btn:hover {
          background: #556cd6;
          transform: translateY(-1px);
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}
