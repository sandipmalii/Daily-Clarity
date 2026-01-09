import { useState, useEffect } from "react";

const Reflection = ({ darkMode }) => {
  const [reflection, setReflection] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("dailyReflection");
    if (saved) setReflection(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("dailyReflection", reflection);
  }, [reflection]);

  useEffect(() => {
    const today = new Date().toDateString();
    const lastSavedDate = localStorage.getItem("lastReflectionDate");
    if (reflection && lastSavedDate !== today) {
      localStorage.setItem("lastReflectionDate", today);
      let streak = parseInt(localStorage.getItem("streak") || "0");
      streak += 1;
      localStorage.setItem("streak", streak);
    }
  }, [reflection]);

  const exportReflection = () => {
    const data = reflection
      ? `Today's Goal: ${
          localStorage.getItem("dailyGoal") || ""
        }\nReflection: ${reflection}`
      : "";
    if (!data) return;
    const blob = new Blob([data], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `DailyReflection_${new Date().toDateString()}.txt`;
    a.click();
  };

  return (
    <div>
      <label
        className={`block mb-2 font-medium ${
          darkMode ? "text-gray-200" : "text-gray-700"
        }`}
      >
        One-Line Reflection
      </label>
      <div className="flex space-x-3">
        <input
          type="text"
          placeholder="What did you learn or finish today?"
          className={`flex-1 px-4 py-3 rounded-lg shadow-sm border focus:outline-none focus:ring-2 ${
            darkMode
              ? "bg-gray-800 border-gray-700 text-gray-100 focus:ring-green-400"
              : "bg-white border-gray-200 focus:ring-green-400"
          }`}
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
        />
        <div className="flex flex-col space-y-2">
          <button
            onClick={exportReflection}
            className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 shadow"
          >
            Export
          </button>
          <button
            onClick={() => {
              const text = (reflection || "").toString().trim();
              const el = document.getElementById("ref-history-save");
              if (!text) {
                if (el) {
                  el.textContent = "Please enter a reflection first";
                  el.className = "text-sm text-red-500 mt-1";
                  setTimeout(() => (el.textContent = ""), 2000);
                }
                return;
              }

              try {
                const arr = JSON.parse(
                  localStorage.getItem("reflectionsHistory") || "[]"
                );
                arr.unshift({ text, date: new Date().toLocaleString() });
                if (arr.length > 100) arr.length = 100;
                localStorage.setItem("reflectionsHistory", JSON.stringify(arr));
                // notify other components in same window
                window.dispatchEvent(new Event("historyUpdated"));
                if (el) {
                  el.textContent = "Saved to history";
                  el.className = "text-sm text-green-600 mt-1";
                  setTimeout(() => (el.textContent = ""), 2000);
                }
              } catch (err) {
                console.error("save reflection history", err);
                if (el) {
                  el.textContent = "Save failed";
                  el.className = "text-sm text-red-500 mt-1";
                  setTimeout(() => (el.textContent = ""), 2000);
                }
              }
            }}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow"
          >
            Save
          </button>
        </div>
      </div>
      {reflection && (
        <p className="mt-2 text-sm text-green-600">Saved to local storage</p>
      )}
      <div id="ref-history-save" className="text-sm text-green-600 mt-1" />
    </div>
  );
};

export default Reflection;
