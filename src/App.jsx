// src/App.jsx
import React, { useEffect, useState, useCallback } from "react";
import Header from "./components/Header.jsx";
import TierBoard from "./components/TierBoard.jsx";
import Tray from "./components/Tray.jsx";
import UploadZone from "./components/UploadZone.jsx";
import UploadModal from "./components/UploadModal.jsx";
import DragGhost from "./components/DragGhost.jsx";
import Toast from "./components/Toast.jsx";
import { TIERS } from "./data/tiers.js";
import { loadState, saveState } from "./utils/storage.js";
import { buildDemoTrayItems } from "./utils/demoData.js";

function App() {
  const [state, setState] = useState(() => {
    const loaded = loadState();

    const isEmptyTray = !loaded.tray?.length;

    const allTiersEmpty = TIERS.every(
      (t) => !(loaded.tiers?.[t.id] || []).length,
    );

    if (isEmptyTray && allTiersEmpty) {
      return {
        tiers: { S: [], A: [], B: [], C: [], D: [] },
        tray: buildDemoTrayItems(),
      };
    }

    return loaded;
  });

  const [dragItem, setDragItem] = useState(null);
  const [dragOverTier, setDragOverTier] = useState(null);

  /* ===== MULTI UPLOAD STATE ===== */

  const [pendingUploads, setPendingUploads] = useState([]);

  const [toast, setToast] = useState(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const showToast = useCallback((msg) => {
    setToast(msg);

    setTimeout(() => setToast(null), 2200);
  }, []);

  /* ===== DRAG + DROP ===== */

  const dropInto = useCallback(
    (tierId) => {
      if (!dragItem) return;

      setState((prev) => {
        const next = structuredClone(prev);

        const item = {
          id: dragItem.id,
          src: dragItem.src,
          label: dragItem.label,
        };

        if (dragItem.from === "tray") {
          next.tray = next.tray.filter((i) => i.id !== dragItem.id);
        } else if (dragItem.from === "tier") {
          next.tiers[dragItem.tierId] = (
            next.tiers[dragItem.tierId] || []
          ).filter((i) => i.id !== item.id);
        }

        if (!next.tiers[tierId]) {
          next.tiers[tierId] = [];
        }

        if (!next.tiers[tierId].find((i) => i.id === item.id)) {
          next.tiers[tierId].push(item);
        }

        return next;
      });

      setDragItem(null);
      setDragOverTier(null);
    },
    [dragItem],
  );

  const removeFromTier = useCallback((tierId, itemId) => {
    setState((prev) => {
      const found = (prev.tiers[tierId] || []).find((i) => i.id === itemId);

      if (!found) return prev;

      const next = structuredClone(prev);

      next.tiers[tierId] = (next.tiers[tierId] || []).filter(
        (i) => i.id !== itemId,
      );

      if (!next.tray.find((i) => i.id === itemId)) {
        next.tray.push(found);
      }

      return next;
    });
  }, []);

  /* ===== TRAY ===== */

  const updateTrayLabel = useCallback((id, label) => {
    setState((prev) => {
      const next = structuredClone(prev);

      const found = next.tray.find((i) => i.id === id);

      if (!found) return prev;

      found.label = label.trim().slice(0, 28);

      return next;
    });
  }, []);

  const deleteFromTray = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      tray: prev.tray.filter((i) => i.id !== id),
    }));
  }, []);

  /* ===== ACTIONS ===== */

  const resetRankings = useCallback(() => {
    const ok = window.confirm("Move all ranked items back to tray?");

    if (!ok) return;

    setState((prev) => {
      const next = structuredClone(prev);

      TIERS.forEach((t) => {
        (next.tiers[t.id] || []).forEach((item) => {
          if (!next.tray.find((i) => i.id === item.id)) {
            next.tray.push(item);
          }
        });

        next.tiers[t.id] = [];
      });

      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    const ok = window.confirm("Delete everything?");

    if (!ok) return;

    setState({
      tiers: { S: [], A: [], B: [], C: [], D: [] },
      tray: [],
    });
  }, []);

  const toggleFS = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  }, []);

  const exportNote = useCallback(() => {
    showToast("📸 Use OS screenshot or browser print to capture!");
  }, [showToast]);

  /* ===== MULTI IMAGE UPLOAD ===== */

  const handleFiles = useCallback(
    (files) => {
      const remaining = 15 - state.tray.length;

      const toProcess = files.slice(0, remaining);

      if (!toProcess.length) return;

      const readers = toProcess.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();

            reader.onload = (ev) => {
              resolve({
                id:
                  "upload_" +
                  Date.now() +
                  "_" +
                  Math.random().toString(36).slice(2, 6),

                src: ev.target.result,

                label: file.name.replace(/\.[^.]+$/, "").slice(0, 28),
              });
            };

            reader.readAsDataURL(file);
          }),
      );

      Promise.all(readers).then((items) => {
        setPendingUploads(items);
      });
    },
    [state.tray.length],
  );

  const handleConfirmUploads = useCallback(
    (items) => {
      const finalItems = items.map((item) => ({
        id: "img_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),

        src: item.src,

        label: item.label?.trim().slice(0, 28) || "Untitled",
      }));

      setState((prev) => ({
        ...prev,
        tray: [...prev.tray, ...finalItems],
      }));

      setPendingUploads([]);

      showToast(
        `✨ Added ${finalItems.length} image${
          finalItems.length > 1 ? "s" : ""
        }`,
      );
    },
    [showToast],
  );

  const handleSkipUploads = useCallback(() => {
    setPendingUploads([]);
  }, []);

  return (
    <div className="app">
      <DragGhost dragItem={dragItem} />

      <UploadModal
        uploads={pendingUploads}
        onConfirm={handleConfirmUploads}
        onSkip={handleSkipUploads}
      />

      {toast && <Toast message={toast} />}

      <Header
        onExport={exportNote}
        onFullscreen={toggleFS}
        onReset={resetRankings}
        onClear={clearAll}
      />

      <main className="main-layout">
        <section className="tier-section section">
          <div className="sec-label">🏆 Rankings</div>

          <TierBoard
            tiers={state.tiers}
            dragItem={dragItem}
            setDragItem={setDragItem}
            dragOverTier={dragOverTier}
            setDragOverTier={setDragOverTier}
            dropInto={dropInto}
            removeFromTier={removeFromTier}
          />
        </section>

        <aside className="tray-side-section section">
          <div className="sec-label">📦 ITEMS</div>

          <Tray
            tray={state.tray}
            setDragItem={setDragItem}
            deleteFromTray={deleteFromTray}
            updateTrayLabel={updateTrayLabel}
          />
        </aside>
      </main>

      <section className="section">
        <div className="sec-label">📂 Upload Images</div>

        <UploadZone onFiles={handleFiles} />
      </section>
    </div>
  );
}

export default App;
