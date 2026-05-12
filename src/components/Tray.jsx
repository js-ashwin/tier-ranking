// src/components/Tray.jsx
import React from "react";
import TrayCard from "./TrayCard.jsx";

function Tray({ tray, setDragItem, deleteFromTray, updateTrayLabel }) {
  if (tray.length === 0) {
    return (
      <div className="tray-grid">
        <div style={{ fontSize: "12px", color: "#c4b5fd", padding: "8px 0" }}>
          📭
        </div>
      </div>
    );
  }

  return (
    <div className="tray-grid">
      {tray.map((item) => (
        <TrayCard
          key={item.id}
          item={item}
          setDragItem={setDragItem}
          deleteFromTray={deleteFromTray}
          updateTrayLabel={updateTrayLabel}
        />
      ))}
    </div>
  );
}

export default Tray;
