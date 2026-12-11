
import { useState, useEffect } from "react";

function BakeTimer() {
  // Step 1: States
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [running, setRunning] = useState(false);

  // Step 2: Calculate time
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  const time = mins + ":" + (secs < 10 ? "0" : "") + secs;

  // Step 3: Timer effect
  useEffect(() => {
    if (!running) {
      return;
    }

    const interval = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  // Step 4: Check if timer reaches zero
  useEffect(() => {
    if (secondsLeft === 0) {
      setRunning(false);
    }
  }, [secondsLeft]);

  // Step 5: Reset function
  function handleReset() {
    setRunning(false);
    setSecondsLeft(10);
  }

  // Step 6: Add 10 seconds
  function addTenSeconds() {
    setSecondsLeft((s) => s + 10);
  }

  return (
    <div>
      <h2>Oven Timer</h2>

      <h1>{time}</h1>

      {secondsLeft === 0 && (
        <h2>Ding! Your bake is ready.</h2>
      )}

      <button
        onClick={() => setRunning(!running)}
        disabled={secondsLeft === 0}
      >
        {running ? "Pause" : "Start"}
      </button>

      <button onClick={handleReset}>
        Reset
      </button>

      <button onClick={addTenSeconds}>
        +10 s
      </button>
    </div>
  );
}

export default BakeTimer;
