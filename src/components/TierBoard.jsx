// src/components/TierBoard.jsx
import React, { useEffect, useCallback } from "react";
import TierRow from "./TierRow.jsx";
import { TIERS } from "../data/tiers.js";

function TierBoard({
  tiers,
  dragItem,
  setDragItem,
  dragOverTier,
  setDragOverTier,
  dropInto,
  removeFromTier,
}) {
  // Re-attach drag handlers to newly rendered rank cards
  useEffect(() => {
    const cards = document.querySelectorAll(".rank-card");
    cards.forEach((card) => {
      // Skip if already has handlers (React will manage this)
      if (card.__reactProps$abc123) return; // simple flag
      card.__reactProps$abc123 = true;

      const handleDragStart = () => {
        const id = card.dataset.id;
        const tid = card.dataset.tier;
        const item = (tiers[tid] || []).find((i) => i.id === id);
        if (item) {
          setDragItem({ ...item, from: "tier", tierId: tid });
          setTimeout(() => (card.style.opacity = "0.25"), 0);
        }
      };

      const handleDragEnd = () => {
        card.style.opacity = "1";
        setDragItem(null);
      };

      card.addEventListener("dragstart", handleDragStart);
      card.addEventListener("dragend", handleDragEnd);

      return () => {
        card.removeEventListener("dragstart", handleDragStart);
        card.removeEventListener("dragend", handleDragEnd);
      };
    });
  }, [tiers, dragItem, setDragItem]);

  return (
    <div className="tier-board">
      {TIERS.map((tier) => (
        <TierRow
          key={tier.id}
          tierId={tier.id}
          items={tiers[tier.id] || []}
          dragItem={dragItem}
          dragOverTier={dragOverTier}
          setDragOverTier={setDragOverTier}
          dropInto={dropInto}
          removeFromTier={removeFromTier}
        />
      ))}
    </div>
  );
}

export default TierBoard;
