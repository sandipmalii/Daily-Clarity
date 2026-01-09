import { useState, useEffect } from "react";

const GoalInput = ({ darkMode }) => {
  const [goal, setGoal] = useState("");

  useEffect(() => {
    const savedGoal = localStorage.getItem("dailyGoal");
    if (savedGoal) setGoal(savedGoal);
  }, []);

  useEffect(() => {
    localStorage.setItem("dailyGoal", goal);
  }, [goal]);

  return (
    <div className="mt-0">
      <label
        className={`block mb-2 font-medium ${
          darkMode ? "text-gray-200" : "text-gray-700"
        }`}
      >
        Today's Goal
      </label>
      <input
        type="text"
        placeholder="Write your main goal today..."
        className={`w-full px-4 py-3 rounded-lg shadow-sm border focus:outline-none focus:ring-2 ${
          darkMode
            ? "bg-gray-800 border-gray-700 text-gray-100 focus:ring-blue-400"
            : "bg-white border-gray-200 focus:ring-blue-400"
        }`}
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />
      <div className="mt-3 flex items-center space-x-3">
        <button
          onClick={() => {
            const text = (goal || "").toString().trim();
            const el = document.getElementById("goal-history-save");
            if (!text) {
              if (el) {
                el.textContent = "Please enter a goal first";
                el.className = "text-sm text-red-500";
                setTimeout(() => (el.textContent = ""), 2000);
              }
              return;
            }

            try {
              const arr = JSON.parse(
                localStorage.getItem("goalsHistory") || "[]"
              );
              arr.unshift({ text, date: new Date().toLocaleString() });
              if (arr.length > 100) arr.length = 100;
              localStorage.setItem("goalsHistory", JSON.stringify(arr));
              // notify other components in same window
              window.dispatchEvent(new Event("historyUpdated"));
              if (el) {
                el.textContent = "Saved to history";
                el.className = "text-sm text-green-600";
                setTimeout(() => (el.textContent = ""), 2000);
              }
            } catch (err) {
              console.error("save history", err);
              if (el) {
                el.textContent = "Save failed";
                el.className = "text-sm text-red-500";
                setTimeout(() => (el.textContent = ""), 2000);
              }
            }
          }}
          className="px-3 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
        >
          Save to History
        </button>
        <div id="goal-history-save" className="text-sm text-green-600" />
      </div>
    </div>
  );
};

export default GoalInput;
