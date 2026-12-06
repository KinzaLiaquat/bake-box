
import { useState } from 'react';

function WaterTracker() {

  const goal = 8;

  const [glasses, setGlasses] = useState(0);

  const percent = Math.min(100, (glasses / goal) * 100);

  return (
    <div>
      <h2>Water Tracker</h2>

      <h3>Glasses today: {glasses} of {goal}</h3>

      <p>
        {glasses < goal
          ? `${goal - glasses} more to go`
          : "Goal reached! Well done."}
      </p>

      <button onClick={() => setGlasses(glasses + 1)}>
        Add a glass
      </button>

      <button onClick={() => setGlasses(Math.max(0, glasses - 1))}>
        Remove
      </button>

      <button onClick={() => setGlasses(0)}>
        Reset
      </button>

      <div className="bar">
        <div
          className="fill"
          style={{ width: percent + "%" }}
        ></div>
      </div>

      <p>Total: {glasses * 250} ml</p>

    </div>
  );
}

export default WaterTracker;
