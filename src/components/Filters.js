import React, { useState } from "react";
import "./Filters.css";

function Filters({ onFilterChange }) {
  const [status, setStatus] = useState("ALL");
  const [search, setSearch] = useState("");

  const handleStatusChange = (e) => {
    setStatus(e.target.value);
    onFilterChange({ status: e.target.value, search });
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    onFilterChange({ status, search: e.target.value });
  };

  return (
    <div className="filters">
      <select value={status} onChange={handleStatusChange}>
        <option value="ALL">All</option>
        <option value="DONE">Done</option>
        <option value="NOT_DONE">Not done</option>
      </select>

      <input
        type="text"
        placeholder="Search about a task..."
        value={search}
        onChange={handleSearchChange}
      />
    </div>
  );
}

export default Filters;