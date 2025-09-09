import React from "react";
import { Task } from "./types";

// Props interface
interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        marginBottom: "0.5rem",
        border: "1px solid #ddd",
        borderRadius: "6px",
        padding: "0.5rem 1rem",
        backgroundColor: task.completed ? "#e0ffe0" : "#fff",
      }}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        style={{ marginRight: "1rem" }}
      />
      <div>
        <p style={{ margin: 0, fontWeight: "bold" }}>{task.description}</p>
        <small>Priority: {task.priority}</small>
      </div>
    </div>
  );
};

export default TaskItem;
