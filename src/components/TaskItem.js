import React, { useState } from "react";
import "./TaskItem.css";

function TaskItem({ task, onToggle, onDelete, onEdit, className = "" }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  const handleSave = () => {
    if (newTitle.trim()) {
      onEdit(task.id, newTitle);
      setIsEditing(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      setIsEditing(false);
      setNewTitle(task.title);
    }
  };

  return (
    <li className={`task-item ${task.done ? "done" : ""} ${className}`.trim()}>
      {isEditing ? (
        <div className="task-edit-mode">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={handleKeyPress}
            className="task-edit-input"
            autoFocus
          />
          <div className="task-edit-actions">
            <button
              onClick={handleSave}
              className="task-save-btn"
              disabled={!newTitle.trim()}
            >
              Save
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setNewTitle(task.title);
              }}
              className="task-cancel-btn"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="task-main-content">
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => onToggle(task.id)}
              className="task-checkbox"
              id={`task-${task.id}`}
            />
            <label htmlFor={`task-${task.id}`} className="task-label">
              <span className="task-title">{task.title}</span>
              <div className="task-status-indicator">
                {task.done ? (
                  <span className="status-done">✓ Completed</span>
                ) : (
                  <span className="status-pending">● Pending</span>
                )}
              </div>
            </label>
          </div>
          <div className="task-actions">
            <button
              onClick={() => setIsEditing(true)}
              className="task-edit-btn"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="task-delete-btn"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TaskItem;
