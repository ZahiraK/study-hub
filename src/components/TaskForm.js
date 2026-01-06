import React, { useState, useRef, useEffect } from "react";
import "./TaskForm.css";

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus(); 
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title);
    setTitle("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        placeholder="new task ..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TaskForm;
