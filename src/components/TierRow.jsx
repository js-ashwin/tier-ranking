// src/components/TierRow.jsx
import React, { useCallback } from "react";
import { TIERS } from "../data/tiers.js";
import RankCard from "./RankCard.jsx";

function TierRow({
  tierId,
  items,
  dragItem,
  dragOverTier,
  setDragOverTier,
  dropInto,
  removeFromTier,
  setDragItem,
}) {
  const handleDragOver = useCallback(
    (e) => {
      e.preventDefault();
      setDragOverTier(tierId);
    },
    [tierId, setDragOverTier],
  );

  const handleDragLeave = useCallback(
    (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) {
        setDragOverTier(null);
      }
    },
    [setDragOverTier],
  );

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragOverTier(null);
      dropInto(tierId);
    },
    [tierId, dropInto, setDragOverTier],
  );

  const tier = TIERS.find((t) => t.id === tierId);
  if (!tier) return null;

  const isDragOver = dragOverTier === tierId;
  const className = `tier-row ${tier.cls} ${isDragOver ? "drag-over" : ""}`;

  return (
    <div
      className={className}
      data-tier={tierId}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="tlabel">
        <span className="tname">{tierId}</span>
        <span className={`${items.length > 0 ? "tcount" : ""}`}>
          {items.length > 0 && items.length}
        </span>
      </div>
      <div className="tier-items">
        {items.map((item) => (
          <RankCard
            key={item.id}
            item={item}
            tierId={tierId}
            setDragItem={setDragItem}
            removeFromTier={removeFromTier}
          />
        ))}
      </div>
    </div>
  );
}

export default TierRow;
