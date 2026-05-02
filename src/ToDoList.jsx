import React, { useState, useEffect } from "react";

function ToDoList() {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem("tasks");
      return raw ? JSON.parse(raw) : ["Sample Task 1", "Sample Task 2"];
    } catch (e) {
      return ["Sample Task 1", "Sample Task 2"];
    }
  });
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    } catch (e) {}
  }, [tasks]);

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }

  function addTask(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (newTask.trim() !== "") {
      setTasks((t) => [...t, newTask.trim()]);
      setNewTask("");
    }
  }

  function deleteTask(index) {
    setTasks((t) => t.filter((_, i) => i !== index));
  }

  function moveTaskUp(index) {
    setTasks((t) => {
      if (index <= 0) return t;
      const nt = [...t];
      [nt[index - 1], nt[index]] = [nt[index], nt[index - 1]];
      return nt;
    });
  }

  function moveTaskDown(index) {
    setTasks((t) => {
      if (index >= t.length - 1) return t;
      const nt = [...t];
      [nt[index], nt[index + 1]] = [nt[index + 1], nt[index]];
      return nt;
    });
  }

  return (
    <div className="to-do-list">
      <h1>To-Do List</h1>

      <form className="input-row" onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter a task..."
          value={newTask}
          onChange={handleInputChange}
          aria-label="New task"
        />
        <button className="add-button" type="submit">
          Add
        </button>
      </form>

      <ol className="task-list">
        {tasks.map((task, index) => (
          <li key={index} className="task-item">
            <span className="task-index">{index + 1}.</span>
            <span className="text">{task}</span>
            <div className="task-actions">
              <button
                className="move-button"
                aria-label={`Move ${index + 1} up`}
                onClick={() => moveTaskUp(index)}
              >
                ▲
              </button>
              <button
                className="move-button"
                aria-label={`Move ${index + 1} down`}
                onClick={() => moveTaskDown(index)}
              >
                ▼
              </button>
              <button
                className="delete-button"
                aria-label={`Delete ${index + 1}`}
                onClick={() => deleteTask(index)}
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default ToDoList;
