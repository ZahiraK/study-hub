import { useState } from "react";

export default function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");

  const login = (password) => {
    if (password === "studyhub123@") {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Mot de passe incorrect");
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return { isAuthenticated, error, login, logout };
}
