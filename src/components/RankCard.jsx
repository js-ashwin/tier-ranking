// src/components/RankCard.jsx
import React from "react";

function RankCard({ item, tierId, setDragItem, removeFromTier }) {
  const handleDragStart = (e) => {
    setDragItem({ ...item, from: "tier", tierId });
    e.dataTransfer.effectAllowed = "move";
    // Fade out effect
    e.currentTarget.style.opacity = "0.25";
  };

  const handleDragEnd = (e) => {
    e.currentTarget.style.opacity = "1";
    setDragItem(null);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    removeFromTier(tierId, item.id);
  };

  return (
    <div
      className="rank-card"
      draggable
      data-id={item.id}
      data-tier={tierId}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="rc-img">
        <img src={item.src} alt={item.label} draggable={false} />
        <button className="rc-del" onClick={handleDelete} title="Back to tray">
          ✕
        </button>
      </div>
      <div className="rc-bubble">{item.label || "Untitled"}</div>
    </div>
  );
}

export default RankCard;
