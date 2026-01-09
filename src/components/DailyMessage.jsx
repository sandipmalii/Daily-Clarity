import { useState, useEffect } from "react";

const messages = [
  "Take one step at a time.",
  "Small progress is still progress.",
  "It's okay to move slow, just don't stop.",
  "Focus on what you can control today.",
  "Your effort matters more than perfection.",
];

const DailyMessage = ({ darkMode }) => {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem("messageDate");
    if (savedDate !== today) {
      const random = messages[Math.floor(Math.random() * messages.length)];
      setMessage(random);
      localStorage.setItem("dailyMessage", random);
      localStorage.setItem("messageDate", today);
    } else {
      setMessage(localStorage.getItem("dailyMessage") || "");
    }
  }, []);

  return (
    <div
      className={`w-full p-4 rounded-lg text-left shadow-sm border ${
        darkMode
          ? "bg-yellow-900 text-yellow-100 border-yellow-800"
          : "bg-yellow-50 text-gray-800 border-yellow-100"
      }`}
    >
      <div className="text-sm font-medium">Daily Message</div>
      <div className="mt-2 text-lg font-semibold">{message}</div>
    </div>
  );
};

export default DailyMessage;
