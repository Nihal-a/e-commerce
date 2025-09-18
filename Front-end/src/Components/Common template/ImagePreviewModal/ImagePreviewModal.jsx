import React from "react";
import "./ImagePreviewModal.css"

const ImagePreviewModal = ({ src, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="imagepreviewṃodal">
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <img src={src} alt="Preview" className="modal-image" />
        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
    </div>
  );
};

export default ImagePreviewModal;
