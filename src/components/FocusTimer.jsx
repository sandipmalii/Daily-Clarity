import { useState, useEffect } from "react";

const FocusTimer = ({ darkMode }) => {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (isRunning && secondsLeft > 0) {
      timer = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0 && isRunning) {
      setIsRunning(false);
      const audio = new Audio("/chime.mp3");
      audio.play();
      alert("🎉 Time's up! Take a short break.");
    }
    return () => clearInterval(timer);
  }, [isRunning, secondsLeft]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="mt-0">
      <div className="flex items-center justify-between">
        <h3
          className={`text-lg font-medium ${
            darkMode ? "text-gray-200" : "text-gray-800"
          }`}
        >
          Focus Timer
        </h3>
        <div className="text-sm text-gray-500">25 min</div>
      </div>

      <div className="mt-4 flex items-center space-x-4">
        <div
          className={`flex-1 text-center py-6 rounded-xl ${
            darkMode ? "bg-gray-900" : "bg-gray-50"
          }`}
        >
          <div className="text-4xl font-extrabold">
            {formatTime(secondsLeft)}
          </div>
        </div>
      </div>

      <div className="mt-4 flex space-x-3">
        <button
          className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 shadow"
          onClick={() => setIsRunning(!isRunning)}
        >
          {isRunning ? "Pause" : "Start"}
        </button>
        <button
          className="px-4 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
          onClick={() => {
            setSecondsLeft(25 * 60);
            setIsRunning(false);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default FocusTimer;
