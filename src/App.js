import React, { useState, useEffect, useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import Login from "./components/Login";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Filters from "./components/Filters";
import useTasks from "./hooks/useTasks";
import Header from "./components/Header";
import "./App.css";

function App() {
  const { theme } = useContext(ThemeContext);
  const [loggedIn, setLoggedIn] = useState(() => {
    const stored = localStorage.getItem("loggedIn");
    return stored === "true";
  });

  const { tasks, addTask, toggleTask, deleteTask, editTask } = useTasks([]);
  const [filters, setFilters] = useState({ status: "ALL", search: "" });

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("loggedIn", loggedIn);
  }, [loggedIn]);

  const filteredTasks = tasks.filter((t) => {
    if (filters.status === "DONE" && !t.done) return false;
    if (filters.status === "NOT_DONE" && t.done) return false;
    if (
      filters.search &&
      !t.title.toLowerCase().includes(filters.search.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className={`App ${theme}`}>
      {!loggedIn ? (
        <Login onSuccess={() => setLoggedIn(true)} />
      ) : (
        <div className="app-container">
          <Header onLogout={() => setLoggedIn(false)} />
          <main className="main-content">
            <div className="content-card">
              <TaskForm onAdd={addTask} />
              <Filters onFilterChange={setFilters} />
              <TaskList
                tasks={filteredTasks}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={editTask}
              />
            </div>
          </main>
          <footer className="app-footer">
            <p>Stay focused, beautiful</p>
          </footer>
        </div>
      )}
    </div>
  );
}

export default App;