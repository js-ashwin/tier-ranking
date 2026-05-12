// src/components/UploadModal.jsx
import React, { useEffect, useRef, useState } from "react";

function UploadModal({ uploads = [], onConfirm, onSkip }) {
  const modalRef = useRef(null);
  const inputRefs = useRef([]);
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (uploads.length) {
      modalRef.current?.classList.add("open");

      const mapped = uploads.map((file, index) => ({
        id: index,
        src: file.src,
        label: file.name || "",
      }));

      setItems(mapped);

      setTimeout(() => {
        inputRefs.current?.[0]?.focus();
        inputRefs.current?.[0]?.select();
      }, 250);
    } else {
      modalRef.current?.classList.remove("open");
    }
  }, [uploads]);

  if (!uploads.length) return null;

  const updateLabel = (id, value) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              label: value,
            }
          : item,
      ),
    );
  };

  const handleConfirm = () => {
    onConfirm(items);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleConfirm();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Enter") {
      if (index < items.length - 1) {
        inputRefs.current[index + 1]?.focus();
        inputRefs.current[index + 1]?.select();
      } else {
        handleConfirm();
      }
    }
  };

  return (
    <div className="modal-bg" ref={modalRef} onClick={handleBackdropClick}>
      <div className="modal multi-upload-modal">
        <div className="modal-top">
          <div className="modal-label">NAME YOUR UPLOADS</div>

          <div className="modal-hint">
            Rename anything before adding to the tray ✨
          </div>
        </div>

        <div className="upload-grid">
          {items.map((item, index) => (
            <div className="upload-card" key={item.id}>
              <div className="upload-preview">
                <img src={item.src} alt={`Upload ${index + 1}`} />
              </div>

              <input
                ref={(el) => (inputRefs.current[index] = el)}
                className="upload-input"
                type="text"
                maxLength={28}
                value={item.label}
                placeholder={`Image ${index + 1}`}
                onChange={(e) => updateLabel(item.id, e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              />
            </div>
          ))}
        </div>

        <div className="modal-actions">
          <button className="modal-cancel" onClick={onSkip}>
            Cancel
          </button>

          <button className="modal-ok" onClick={handleConfirm}>
            Upload All ({items.length}) ✓
          </button>
        </div>
      </div>
    </div>
  );
}

export default UploadModal;
