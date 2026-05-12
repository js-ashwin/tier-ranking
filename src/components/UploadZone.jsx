// src/components/UploadZone.jsx
import React, { useRef, useCallback } from "react";

function UploadZone({ onFiles }) {
  const fileInputRef = useRef(null);
  const dropZoneRef = useRef(null);

  const handleFiles = useCallback(
    (files) => {
      const imageFiles = Array.from(files).filter((f) =>
        f.type.startsWith("image/"),
      );
      if (imageFiles.length) {
        onFiles(imageFiles);
      }
    },
    [onFiles],
  );

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleChange = (e) => {
    handleFiles(e.target.files);
    e.target.value = "";
  };

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    dropZoneRef.current?.classList.add("dov");
  }, []);

  const handleDragLeave = useCallback((e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      dropZoneRef.current?.classList.remove("dov");
    }
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      dropZoneRef.current?.classList.remove("dov");
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles],
  );

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        multiple
        accept="image/*"
        onChange={handleChange}
        id="file-input"
        style={{ display: "none" }}
      />
      <div
        className="drop-zone"
        ref={dropZoneRef}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="drop-icon">🌟</div>
        <div className="drop-txt">Drop images here or tap to browse</div>
        <div className="drop-sub">
          Up to 15 images · JPG, PNG, WEBP, GIF · You'll name each one!
        </div>
      </div>
    </>
  );
}

export default UploadZone;
