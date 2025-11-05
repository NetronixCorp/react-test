
# React Mid-Level Technical Test — Placeholder Project

**Estimated time:** ~1.5 hours

This repository is a **Create React App** starter configured intentionally with *placeholders only*. The goal for candidates is to implement the required features described below using React (JavaScript), `fetch` (or axios), and appropriate state management.

## Project structure (already provided)
- `package.json`
- `public/index.html`
- `src/`
  - `index.js`
  - `App.jsx` (shell with placeholder imports)
  - `App.css` (minimal styles)
  - `components/`
    - `SearchBar.jsx` (placeholder)
    - `UserList.jsx` (placeholder)
    - `UserDetails.jsx` (placeholder)

## Requirements (Core — must complete)

1. **Fetch and display users**
   - Endpoint: `https://jsonplaceholder.typicode.com/users`
   - On app load, fetch the list of users.
   - Show users in a list or table with at least: **Name**, **Email**, **Website**.
   - Show a loading indicator while fetching.
   - Show an error message if fetching fails.

2. **Search**
   - Implement a search input to filter users by **name** (case-insensitive).
   - Filter should update as the candidate types (debouncing optional).

3. **User details view**
   - Clicking a user in the list shows details: Name, Username, Email, Phone, Website.
   - This can be shown in a modal or adjacent panel (as the current layout suggests).

4. **State management**
   - Use React hooks: `useState` and `useEffect` appropriately.
   - Organize state to keep list, loading, error, search term, and selected user.

## Bonus (optional — extra points)
- Add pagination (5 users per page).
- Add a "Refresh" button to re-fetch users from the API.
- Replace lifted state with Context API for global user state (or implement a simple Redux/RTK slice).

## Deliverables
- Implemented code in `/src` — keep filenames the same.
- Short `README` notes in your fork/branch explaining any decisions or tradeoffs.
- (Optional) Unit tests for one component or a utility function.

## How to run locally
1. `npm install`
2. `npm start`
3. Open http://localhost:3000

## Evaluation criteria
- Correctness: app meets the core requirements.
- Code quality: readability, decomposition, naming, comments where useful.
- State management: clean usage of hooks or Context/Redux for bonus.
- Error handling: loading & error states handled well.
- UI/UX: reasonable layout and responsiveness.

---
Good luck! Implement the features in the provided components and keep the UI minimal and focused on functionality.
