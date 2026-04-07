function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div className="task-item">
      <span
        className="task-text"
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          color: task.completed ? "gray" : "black",
        }}
      >
        {task.text}
      </span>

      <div className="buttons">
        <button className="complete-btn" onClick={toggleTask}>
          ✔
        </button>
        <button className="delete-btn" onClick={deleteTask}>
          ❌
        </button>
      </div>
    </div>
  );
}

export default TaskItem;