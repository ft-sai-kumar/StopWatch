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

const LapList = () => {
  const { laps } = useContext(StopwatchContext);

  if (!laps.length) return null;

  const fastest = Math.min(...laps);

  return (
    <div className="max-h-40 overflow-y-auto">
      {laps.map((lapTime, index) => (
        <div
          key={index}
          className={`flex justify-between px-4 py-2 rounded-md mb-2 ${lapTime === fastest
              ? "bg-green-500 text-white font-bold"
              : "bg-gray-200 text-black"
            }`}
        >
          <span>Lap {index + 1}</span>
          <span>{formatTime(lapTime)}</span>
        </div>
      ))}
    </div>
  );
};

export default LapList;
