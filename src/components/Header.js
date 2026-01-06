import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "./Header.css";

function Header({ onLogout }) {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <div className="logo-icon">📚</div>
          <div>
            <h1 className="app-title">StudyHub Manager</h1>
            <p className="app-subtitle">Your personal task organizer</p>
          </div>
        </div>
        <div className="header-actions">
          <button className="theme-toggle" onClick={toggleTheme}>
            <span className="theme-toggle-icon">
              {theme === "light" ? "🌙" : "☀️"}
            </span>
            {theme === "light" ? "Dark" : "Light"}
          </button>
          <button className="logout-btn" onClick={onLogout}>
            <span className="logout-icon">👋</span>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;