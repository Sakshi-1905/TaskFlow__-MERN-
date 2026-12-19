
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (err) {
      setError("Unable to load tasks. Check your backend.");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    try {
      const taskData = {
        title: title.trim(),
        description,
        priority,
        dueDate: dueDate || null,
      };

      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, taskData);
      } else {
        await axios.post(API_URL, taskData);
      }

      resetForm();
      setError("");
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setTitle(task.title);
    setDescription(task.description || "");
    setPriority(task.priority || "Medium");
    setDueDate(task.dueDate ? task.dueDate.slice(0, 10) : "");
    setError("");
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTasks();
    } catch (err) {
      setError("Unable to delete task.");
    }
  };

  const handleComplete = async (task) => {
    try {
      await axios.put(`${API_URL}/${task._id}`, {
        ...task,
        completed: !task.completed,
      });
      fetchTasks();
    } catch (err) {
      setError("Unable to update task.");
    }
  };

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Completed" && task.completed) ||
      (filter === "Pending" && !task.completed);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app">
      <header className="header">
        <h1>TaskFlow</h1>
        <p>Plan better. Stay organized. Get things done!</p>
      </header>

      <main className="container">
        <h2 className="welcome">Your Daily Dashboard 👋</h2>
        <p className="subtitle">Manage your tasks in one place.</p>

        <div className="stats">
          <div className="stat-card">
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h3>{completed}</h3>
            <p>Completed</p>
          </div>

          <div className="stat-card">
            <h3>{pending}</h3>
            <p>Pending</p>
          </div>
        </div>

        <section className="progress-section">
          <div className="progress-heading">
            <h3>Overall Progress</h3>
            <span>{progress}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </section>

        <section className="task-form">
          <h2>{editingId ? "Edit Task ✏️" : "Add New Task ✨"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="What do you need to do?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Add a description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="3"
            />

            <div className="form-row">
              <div>
                <label>Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>

              <div>
                <label>Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>
            </div>

            <div className="form-buttons">
              <button type="submit">
                {editingId ? "Update Task" : "Add Task"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {error && <p className="error">{error}</p>}

        <section className="task-list">
          <h2>My Tasks</h2>

          <input
            type="text"
            className="search"
            placeholder="🔍 Search your tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="filters">
            {["All", "Pending", "Completed"].map((item) => (
              <button
                key={item}
                className={filter === item ? "active-filter" : "filter-btn"}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {filteredTasks.length === 0 ? (
            <p className="empty">No tasks found. Add a new task!</p>
          ) : (
            filteredTasks.map((task) => (
              <div
                className={`task-card ${task.completed ? "completed" : ""}`}
                key={task._id}
              >
                <div className="task-info">
                  <h3>{task.title}</h3>
                  <p>{task.description || "No description"}</p>

                  <div className="task-details">
                    <span className={`priority ${task.priority || "Medium"}`}>
                      {task.priority || "Medium"} Priority
                    </span>

                    {task.dueDate && (
                      <span className="due-date">
                        📅 {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    )}

                    <span className="status">
                      {task.completed ? "✓ Completed" : "Pending"}
                    </span>
                  </div>
                </div>

                <div className="task-actions">
                  <button
                    className="complete-btn"
                    onClick={() => handleComplete(task)}
                  >
                    {task.completed ? "Undo" : "Complete"}
                  </button>

                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(task)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(task._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </main>

      <footer>
        <p>Made with ❤️ | TaskFlow © 2026</p>
      </footer>
    </div>
  );
}

export default App;
