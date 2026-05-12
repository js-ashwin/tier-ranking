// src/components/DragGhost.jsx
import React, { useEffect, useState } from "react";

function DragGhost({ dragItem }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleDragOver = (e) => {
      if (dragItem) {
        setPosition({
          x: e.clientX - 10,
          y: e.clientY - 5,
        });
      }
    };

    document.addEventListener("dragover", handleDragOver);
    return () => document.removeEventListener("dragover", handleDragOver);
  }, [dragItem]);

  if (!dragItem) return null;

  return (
    <div
      className="drag-ghost"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        display: "flex",
      }}
    >
      <div className="ghost-img">
        <img src={dragItem.src} alt={dragItem.label} />
      </div>
      <div className="ghost-bubble">{dragItem.label || "Untitled"}</div>
    </div>
  );
}

export default DragGhost;
