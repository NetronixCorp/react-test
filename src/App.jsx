import React from "react";
import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";
import UserDetails from "./components/UserDetails";

export default function App() {
  // NOTE: This project intentionally includes placeholders only.
  // Candidates should implement data fetching, state management, and UI behaviors.
  return (
    <div className="app-container">
      <header>
        <h1>User Directory — Placeholder Test</h1>
        <p className="hint">This project contains placeholder components. Implement the required features.</p>
      </header>

      <main className="layout">
        <section className="left">
          {/* SearchBar should provide a case-insensitive filter input */}
          <SearchBar />

          {/* UserList should display fetched users (Name, Email, Website), loading and error states */}
          <UserList />
        </section>

        <aside className="right">
          {/* UserDetails should show selected user details */}
          <UserDetails />
        </aside>
      </main>

      <footer>
        <small>Instructions: See README.md (root) for task details and bonus requirements.</small>
      </footer>
    </div>
  );
}
