import React from "react";
import TaskItem from "./TaskItem";
import "./TaskList.css";

function TaskList({ tasks, onToggle, onDelete, onEdit, className = "" }) {
  if (tasks.length === 0) {
    return (
      <div className={`empty-state ${className}`.trim()}>
        <h3 className="empty-state-title">No tasks yet</h3>
        <p className="empty-state-message">
          Add your first task to get started with your study journey!
        </p>
      </div>
    );
  }

  return (
    <ul className={`task-list ${className}`.trim()}>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          className="task-list-item"
        />
      ))}
    </ul>
  );
}

export default TaskList;