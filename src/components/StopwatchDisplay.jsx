import { useContext } from "react";
import { StopwatchContext } from "../context/StopwatchContext";

const formatTime = (ms) => {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milli = Math.floor((ms % 1000) / 10);

  return `${minutes.toString().padStart(2, "0")}:
          ${seconds.toString().padStart(2, "0")}:
          ${milli.toString().padStart(2, "0")}`;
};

const StopwatchDisplay = () => {
  const { time } = useContext(StopwatchContext);

  return (
    <h2 className="text-5xl font-mono font-semibold mb-8">
      {formatTime(time)}
    </h2>
  );
};

export default StopwatchDisplay;
