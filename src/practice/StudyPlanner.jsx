
import { useState } from 'react';

function StudyPlanner() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState('');

  function addTask() {
    if (taskName.trim() === '') {
      return;
    }

    setTasks([...tasks, taskName]);
    setTaskName('');
  }

  function resetTasks() {
    setTasks([]);
    setTaskName('');
  }

  const totalTasks = tasks.length;

  return (
    <div>
      <h2>My Study Planner</h2>

      <input
        type="text"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        placeholder="Enter your study task"
      />

      <button onClick={addTask}>Add Task</button>

      <h3>Total Tasks: {totalTasks}</h3>

      {tasks.length === 0 ? (
        <p>No tasks added yet!</p>
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      )}

      <button onClick={resetTasks}>Reset</button>
    </div>
  );
}

export default StudyPlanner;
