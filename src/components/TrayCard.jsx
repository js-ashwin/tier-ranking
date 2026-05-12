// src/components/TrayCard.jsx
import React, { useRef, useEffect } from "react";

function TrayCard({ item, setDragItem, deleteFromTray, updateTrayLabel }) {
  const bubbleRef = useRef(null);

  const handleDragStart = (e) => {
    setDragItem({ ...item, from: "tray" });
    e.currentTarget.parentElement.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnd = (e) => {
    e.currentTarget.parentElement.classList.remove("dragging");
    e.currentTarget.style.opacity = "1";
    setDragItem(null);
  };

  const handleLabelBlur = () => {
    const label = bubbleRef.current.textContent.trim().slice(0, 28);
    updateTrayLabel(item.id, label);
  };

  const handleLabelKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      bubbleRef.current.blur();
    }
  };

  const handleDelete = () => {
    deleteFromTray(item.id);
  };

  return (
    <div className="tray-card" data-id={item.id}>
      <div
        className="tray-img-wrap"
        draggable
        data-id={item.id}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <img src={item.src} alt={item.label} draggable={false} />
      </div>
      <div
        className="tray-bubble"
        contentEditable
        spellCheck={false}
        data-id={item.id}
        ref={bubbleRef}
        suppressContentEditableWarning={true}
        onBlur={handleLabelBlur}
        onKeyDown={handleLabelKeyDown}
      >
        {item.label || "Untitled"}
      </div>
      <button className="tray-del" onClick={handleDelete} title="Delete">
        ✕
      </button>
    </div>
  );
}

export default TrayCard;
