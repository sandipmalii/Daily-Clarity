import React, { useEffect, useState } from "react";

const History = ({ darkMode }) => {
  const [goals, setGoals] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("goalsHistory") || "[]");
    } catch {
      return [];
    }
  });

  const [refs, setRefs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("reflectionsHistory") || "[]");
    } catch {
      return [];
    }
  });

  // Listen for storage changes and custom history events so history updates in the same tab
  useEffect(() => {
    function load() {
      try {
        const g = JSON.parse(localStorage.getItem("goalsHistory") || "[]");
        const r = JSON.parse(
          localStorage.getItem("reflectionsHistory") || "[]"
        );
        setGoals(g);
        setRefs(r);
      } catch {
        setGoals([]);
        setRefs([]);
      }
    }

    function onStorage(e) {
      if (!e) return;
      if (e.key === "goalsHistory" || e.key === "reflectionsHistory") load();
    }

    function onHistoryUpdated() {
      load();
    }

    window.addEventListener("storage", onStorage);
    window.addEventListener("historyUpdated", onHistoryUpdated);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("historyUpdated", onHistoryUpdated);
    };
  }, []);

  const clearGoals = () => {
    localStorage.removeItem("goalsHistory");
    setGoals([]);
  };

  const clearRefs = () => {
    localStorage.removeItem("reflectionsHistory");
    setRefs([]);
  };

  return (
    <div
      className={`mt-6 rounded-2xl p-4 border ${
        darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-100"
      }`}
    >
      <h4 className="text-sm font-semibold">History</h4>
      <div className="mt-3 grid grid-cols-1 gap-4">
        <div>
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-500">Today's Goals</div>
            <button
              onClick={clearGoals}
              className="text-xs text-red-500 hover:underline"
            >
              Clear
            </button>
          </div>
          <ul className="mt-2 max-h-40 overflow-auto text-sm space-y-2">
            {goals.length === 0 && (
              <li className="text-gray-400">No saved goals</li>
            )}
            {goals.map((g, i) => (
              <li
                key={i}
                className={`py-1 border rounded px-2 ${
                  darkMode ? "bg-gray-900" : "bg-gray-50"
                }`}
              >
                <div className="font-medium">{g.text}</div>
                <div className="text-xs text-gray-400">{g.date}</div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-500">Reflections</div>
            <button
              onClick={clearRefs}
              className="text-xs text-red-500 hover:underline"
            >
              Clear
            </button>
          </div>
          <ul className="mt-2 max-h-40 overflow-auto text-sm space-y-2">
            {refs.length === 0 && (
              <li className="text-gray-400">No saved reflections</li>
            )}
            {refs.map((r, i) => (
              <li
                key={i}
                className={`py-1 border rounded px-2 ${
                  darkMode ? "bg-gray-900" : "bg-gray-50"
                }`}
              >
                <div className="font-medium">{r.text}</div>
                <div className="text-xs text-gray-400">{r.date}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default History;
