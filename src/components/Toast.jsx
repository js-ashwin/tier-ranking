// src/components/Toast.jsx
import React from "react";

function Toast({ message }) {
  if (!message) return null;

  return <div className="toast">{message}</div>;
}

export default Toast;
