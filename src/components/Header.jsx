// src/components/Header.jsx
import React from "react";

function Header({ onExport, onFullscreen, onReset, onClear }) {
  const toggleTierPattern = () => {
    document.documentElement.classList.toggle("show-tier-pattern");
  };
  return (
    <header className="hdr">
      <div className="logo-wrap">
        <div className="logo-icon">⚡</div>
        <div>
          <div className="logo-text">TierForge</div>
          <div className="logo-sub">CREATOR RANKING STUDIO</div>
        </div>
      </div>
      <div className="toolbar">
        <button className="btn pattern-toggle-btn" onClick={toggleTierPattern}>
          Toggle Emojis
        </button>
        <button className="btn btn-export" onClick={onExport}>
          📸 Export
        </button>
        <button className="btn" onClick={onFullscreen}>
          ⛶ Fullscreen
        </button>
        <button className="btn" onClick={onReset}>
          ↺ Reset
        </button>
        <button className="btn btn-danger" onClick={onClear}>
          ✕ Clear
        </button>
      </div>
    </header>
  );
}

export default Header;
