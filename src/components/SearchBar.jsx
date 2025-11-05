import React from "react";

export default function SearchBar() {
  // TODO: Replace this placeholder with a working controlled input that filters users by name.
  return (
    <div className="search-bar placeholder">
      <label>
        Search users by name:
        <input type="text" placeholder="Implement me (case-insensitive filter)" disabled />
      </label>
      <p className="note">Placeholder component — implement filtering logic and lift state up or use context.</p>
    </div>
  );
}
