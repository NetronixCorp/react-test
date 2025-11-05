import React from "react";

export default function UserList() {
  // TODO: Implement fetching from https://jsonplaceholder.typicode.com/users
  // - Show loading indicator while fetching
  // - Display error if fetch fails
  // - Display a list/table with Name, Email, Website
  // - Clicking a user should set the selected user for details view
  return (
    <div className="user-list placeholder">
      <h2>Users</h2>
      <div className="card">
        <p><em>Placeholder: Implement data fetching and list rendering.</em></p>
        <ul>
          <li>Leanne Graham — Sincere@april.biz — hildegard.org</li>
          <li>Ervin Howell — Shanna@melissa.tv — anastasia.net</li>
          <li>Clementine Bauch — Nathan@yesenia.net — ramiro.info</li>
        </ul>
      </div>
    </div>
  );
}
