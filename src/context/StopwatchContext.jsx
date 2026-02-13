import { createContext, useState, useEffect, useRef } from "react";

export const StopwatchContext = createContext();

export const StopwatchProvider = ({ children }) => {
  const [time, setTime] = useState(
    Number(localStorage.getItem("time")) || 0
  );
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState(
    JSON.parse(localStorage.getItem("laps")) || []
  );
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const intervalRef = useRef(null);

  // Timer logic
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prev => prev + 10);
      }, 10);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  // Persist data
  useEffect(() => {
    localStorage.setItem("time", time);
    localStorage.setItem("laps", JSON.stringify(laps));
  }, [time, laps]);

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Functions
  const start = () => setIsRunning(true);

  const pause = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
  };

  const reset = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
    setTime(0);
    setLaps([]);
  };

  const lap = () => {
    setLaps(prev => [...prev, time]);
  };

  return (
    <StopwatchContext.Provider
      value={{
        time,
        isRunning,
        laps,
        darkMode,
        setDarkMode,
        start,
        pause,
        reset,
        lap
      }}
    >
      {children}
    </StopwatchContext.Provider>
  );
};
