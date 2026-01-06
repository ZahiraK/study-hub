import { useReducer, useCallback, useEffect } from "react";
import useLocalStorage from "./useLocalStorage";

function tasksReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return [...state, { id: Date.now(), title: action.payload, done: false, createdAt: Date.now() }];
    case "TOGGLE_TASK":
      return state.map((t) => (t.id === action.payload ? { ...t, done: !t.done } : t));
    case "DELETE_TASK":
      return state.filter((t) => t.id !== action.payload);
    case "EDIT_TASK":
      return state.map((t) => (t.id === action.payload.id ? { ...t, title: action.payload.title } : t));
    default:
      return state;
  }
}

function useTasks() {
  const [storedTasks, setStoredTasks] = useLocalStorage("tasks", []);
  const [tasks, dispatch] = useReducer(tasksReducer, storedTasks);

  // Sync reducer state back to localStorage !!!
  useEffect(() => {
    setStoredTasks(tasks);
  }, [tasks, setStoredTasks]);

  const addTask = useCallback((title) => dispatch({ type: "ADD_TASK", payload: title }), []);
  const toggleTask = useCallback((id) => dispatch({ type: "TOGGLE_TASK", payload: id }), []);
  const deleteTask = useCallback((id) => dispatch({ type: "DELETE_TASK", payload: id }), []);
  const editTask = useCallback((id, title) => dispatch({ type: "EDIT_TASK", payload: { id, title } }), []);

  return { tasks, addTask, toggleTask, deleteTask, editTask };
}

export default useTasks;