import React, { useState } from "react";
import { Task, Priority } from "./types";
import TaskList from "./TaskList";

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [description, setDescription] = useState<string>("");
  const [priority, setPriority] = useState<Priority>(Priority.LOW);
  const [filter, setFilter] = useState<string>("all");

  const addTask = () => {
    if (description.trim() === "") return;
    const newTask: Task = {
      id: Date.now(),
      description,
      priority,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setDescription("");
    setPriority(Priority.LOW);
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "incomplete") return !task.completed;
    return true;
  });

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "auto" }}>
      <h1>📝 Task Manager</h1>

      {/* Add Task */}
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter task description"
          style={{ marginRight: "1rem", padding: "0.5rem" }}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          style={{ marginRight: "1rem", padding: "0.5rem" }}
        >
          <option value={Priority.LOW}>Low</option>
          <option value={Priority.MEDIUM}>Medium</option>
          <option value={Priority.HIGH}>High</option>
        </select>
        <button onClick={addTask} style={{ padding: "0.5rem 1rem" }}>
          Add Task
        </button>
      </div>

      {/* Filter */}
      <div style={{ marginBottom: "1rem" }}>
        <button onClick={() => setFilter("all")} style={{ marginRight: "0.5rem" }}>
          All
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={{ marginRight: "0.5rem" }}
        >
          Completed
        </button>
        <button onClick={() => setFilter("incomplete")}>Incomplete</button>
      </div>

      {/* Task List */}
      <TaskList tasks={filteredTasks} onToggle={toggleTask} />
    </div>
  );
};

export default App;

