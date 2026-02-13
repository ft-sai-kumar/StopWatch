import { useContext } from "react";
import { StopwatchContext } from "../context/StopwatchContext";

const ThemeToggle = () => {
  const { darkMode, setDarkMode } =
    useContext(StopwatchContext);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="absolute top-6 right-6 px-4 py-2 rounded-lg bg-indigo-500 text-white"
    >
      {darkMode ? "☀ Light" : "🌙 Dark"}
    </button>
  );
};

export default ThemeToggle;
