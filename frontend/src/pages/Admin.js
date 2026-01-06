import React, { useRef } from "react";

function Admin() {
  // If you need useRef, make sure it's imported from React
  const inputRef = useRef(null);
  const formRef = useRef(null);

  return (
    <div>
      <h1>Admin Panel</h1>
      <p>Admin functionality coming soon...</p>
    </div>
  );
}

export default Admin;

