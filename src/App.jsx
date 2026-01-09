import { useState, useEffect } from "react";
import GoalInput from "./components/GoalInput";
import FocusTimer from "./components/FocusTimer";
import Reflection from "./components/Reflection";
import DailyMessage from "./components/DailyMessage";
import History from "./components/History";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Load darkMode preference
  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved) setDarkMode(saved === "true");
  }, []);

  // Save darkMode preference
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const streak = localStorage.getItem("streak") || 0;

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-gray-100"
          : "bg-gradient-to-br from-indigo-50 via-pink-50 to-yellow-50 text-gray-900"
      }`}
    >
      <header className="max-w-6xl mx-auto px-8 py-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Daily Clarity
          </h1>
          <p className="text-sm text-gray-500">
            Focus, reflect, and build momentum — one day at a time.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-green-500 font-semibold">
            🔥 Streak: {streak} days
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-3 py-2 rounded-md border shadow-sm transition ${
              darkMode
                ? "bg-gray-800 border-gray-700 text-gray-100 hover:bg-gray-700"
                : "bg-white border-gray-200 text-gray-800 hover:shadow-md"
            }`}
          >
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left / Main Column */}
          <section className={`lg:col-span-2 space-y-6`}>
            <div
              className={`rounded-2xl p-8 shadow-lg ${
                darkMode ? "bg-gray-800" : "bg-white"
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Today</h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Plan your main goal and focus with a simple timer.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <GoalInput darkMode={darkMode} />
                </div>
                <div>
                  <FocusTimer darkMode={darkMode} />
                </div>
              </div>

              <div className="mt-6">
                <DailyMessage darkMode={darkMode} />
              </div>
            </div>
          </section>

          {/* Right / Sidebar */}
          <aside>
            <div
              className={`rounded-2xl p-6 shadow-lg sticky top-20 ${
                darkMode ? "bg-gray-800" : "bg-white"
              }`}
            >
              <h3 className="text-lg font-semibold">Reflection</h3>
              <p className="text-sm text-gray-500 mt-2">
                Capture a one-line reflection to keep the momentum going.
              </p>
              <div className="mt-4">
                <Reflection darkMode={darkMode} />
              </div>
              <div className="mt-4">
                <History darkMode={darkMode} />
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;
