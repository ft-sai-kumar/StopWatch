import { useContext } from "react";
import { StopwatchContext } from "../context/StopwatchContext";

const Controls = () => {
  const { isRunning, start, pause, reset, lap } =
    useContext(StopwatchContext);

  return (
    <div className="flex justify-center gap-4 mb-6">
      {!isRunning ? (
        <button
          onClick={start}
          className="bg-green-500 px-4 py-2 rounded-lg text-white"
        >
          Start
        </button>
      ) : (
        <button
          onClick={pause}
          className="bg-yellow-500 px-4 py-2 rounded-lg text-white"
        >
          Pause
        </button>
      )}

      <button
        onClick={reset}
        className="bg-red-500 px-4 py-2 rounded-lg text-white"
      >
        Reset
      </button>

      <button
        onClick={lap}
        disabled={!isRunning}
        className="bg-blue-500 px-4 py-2 rounded-lg text-white disabled:opacity-50"
      >
        Lap
      </button>
    </div>
  );
};

export default Controls;
