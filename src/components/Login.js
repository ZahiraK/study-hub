import React, { useState } from "react";
import useAuth from "../hooks/useAuth";
import "./Login.css";

function Login({ onSuccess }) {
  const [password, setPassword] = useState("");
  const { isAuthenticated, error, login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(password);
    if (password === "studyhub123@") {
      onSuccess();
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2 className="login-title">StudyHub Manager</h2>
          <p className="login-subtitle">Your personal study task manager</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="form-input"
              autoFocus
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button className="login-btn" type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
