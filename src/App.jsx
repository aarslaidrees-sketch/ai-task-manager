import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
  
    return savedTasks
      ? JSON.parse(savedTasks)
      : [
          {
            id: 1,
            title: "Complete React assignment",
            completed: false,
          },
          {
            id: 2,
            title: "Review AI-generated code",
            completed: true,
          },
        ];
  });
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();

    if (!newTask.trim()) return;

    const task = {
      id: Date.now(),
      title: newTask.trim(),
      completed: false,
    };

    setTasks([...tasks, task]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (id) => {
    const currentTask = tasks.find((task) => task.id === id);
  
    if (!currentTask) return;
  
    const updatedTitle = window.prompt(
      "Edit task:",
      currentTask.title
    );
  
    if (!updatedTitle || !updatedTitle.trim()) return;
  
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, title: updatedTitle.trim() }
          : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "active" && !task.completed) ||
      (filter === "completed" && task.completed);
  
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());
  
    return matchesFilter && matchesSearch;
  });

  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div>
            <p className="eyebrow">AI Frontend Engineering</p>
            <h1>Task Manager</h1>
            <p className="subtitle">
              Organize your work and stay productive.
            </p>
          </div>

          <div className="stats">
            <div className="stat">
              <strong>{tasks.length}</strong>
              <span>Total</span>
            </div>

            <div className="stat">
              <strong>{activeCount}</strong>
              <span>Active</span>
            </div>

            <div className="stat">
              <strong>{completedCount}</strong>
              <span>Done</span>
            </div>
          </div>
        </header>

        <form className="task-form" onSubmit={addTask}>
          <input
            type="text"
            placeholder="What do you need to do?"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />

          <button type="submit">Add Task</button>
        </form>

        <div className="filters">
        <div className="search-box">
  <input
    type="text"
    placeholder="Search tasks..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            className={filter === "active" ? "active" : ""}
            onClick={() => setFilter("active")}
          >
            Active
          </button>

          <button
            className={filter === "completed" ? "active" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>

        <main className="task-list">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">✓</div>
              <h2>No tasks here</h2>
              <p>Add a task or change the filter.</p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                className={`task ${task.completed ? "completed" : ""}`}
                key={task.id}
              >
                <button
                type="button"
                className="check-button"
                  onClick={() => toggleTask(task.id)}
                  aria-label={`Mark ${task.title} as ${
                    task.completed ? "active" : "completed"
                  }`}
                >
                  {task.completed ? "✓" : ""}
                </button>

                <span className="task-title">{task.title}</span>

                <div className="task-actions">
                <button
  type="button"
  className="edit-button"
    onClick={() => editTask(task.id)}
    aria-label={`Edit ${task.title}`}
  >
    Edit
  </button>

  <button
  type="button"
  className="delete-button"
    onClick={() => deleteTask(task.id)}
    aria-label={`Delete ${task.title}`}
  >
    Delete
  </button>
</div>
              </div>
            ))
          )}
        </main>

        <footer>
          <p>Built with React • AI-assisted development</p>
        </footer>
      </div>
    </div>
  );
}

export default App;