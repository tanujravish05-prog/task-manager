import { useState } from "react";
import TaskItem from "./components/TaskItem";
import "./styles.css";
function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // Add Task
  const addTask = () => {
    if (input.trim() === "") return;

    const newTask = {
      text: input,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setInput("");
  };

  // Toggle Complete
  const toggleTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  // Delete Task
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="container">
      <h1>Task Manager</h1>
      <p style={{ textAlign: "center", color: "#777" }}>
  Manage your daily tasks efficiently 🚀
</p>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      {/* Conditional Rendering */}
      {tasks.length === 0 ? (
        <p className="empty">No tasks available</p>
      ) : (
        <div className="task-list">
          {tasks.map((task, index) => (
            <TaskItem
              key={index}
              task={task}
              toggleTask={() => toggleTask(index)}
              deleteTask={() => deleteTask(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;