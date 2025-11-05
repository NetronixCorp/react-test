import React from "react";

export default function UserDetails() {
  // TODO: Implement details view for the selected user.
  // Should display: Name, Username, Email, Phone, Website
  return (
    <div className="user-details placeholder">
      <h2>Selected User</h2>
      <div className="card">
        <p><em>Placeholder: Implement selected user details here.</em></p>
        <dl>
          <dt>Name</dt><dd>—</dd>
          <dt>Username</dt><dd>—</dd>
          <dt>Email</dt><dd>—</dd>
          <dt>Phone</dt><dd>—</dd>
          <dt>Website</dt><dd>—</dd>
        </dl>
      </div>
    </div>
  );
}
