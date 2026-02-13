import { useContext } from "react";
import { StopwatchContext } from "../context/StopwatchContext";
import StopwatchDisplay from "../components/StopwatchDisplay";
import Controls from "../components/Controls";
import LapList from "../components/LapList";
import ThemeToggle from "../components/ThemeToggle";

const StopwatchPage = () => {
  const { darkMode, laps } = useContext(StopwatchContext);

  const hasLaps = laps.length > 0;

  return (
    <div
      className={`relative min-h-screen flex items-center justify-center px-4 transition-all duration-500 ${darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
        }`}
    >
      {/* Theme Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* Animated Layout */}
      <div
        className={`flex items-center transition-all duration-700 ease-out
        ${hasLaps ? "flex-col md:flex-row gap-12" : "justify-center"}`}
      >
        {/* Stopwatch Circle */}
        <div
          className={`flex flex-col items-center justify-center 
          w-85 h-85 rounded-full shadow-xl
          transition-all duration-700 ease-out
          ${hasLaps ? "md:translate-x-0" : "md:translate-x-0"}
          ${darkMode
              ? "bg-gray-800 border border-gray-700"
              : "bg-white border border-gray-200"
            }`}
        >
          <h1 className="text-xl font-semibold mb-4 tracking-wide">
            ⏱ Stopwatch
          </h1>

          <StopwatchDisplay />

          <div className="mt-4">
            <Controls />
          </div>
        </div>

        {/* Animated Lap Panel */}
        <div
          className={`w-full md:w-70 transform transition-all duration-700 ease-out
          ${hasLaps
              ? "opacity-100 translate-y-0 md:translate-y-0 md:translate-x-0"
              : "opacity-0 translate-y-4 md:translate-x-10 pointer-events-none absolute"
            }`}
        >
          {hasLaps && <LapList />}
        </div>
      </div>
    </div>
  );
};

export default StopwatchPage;