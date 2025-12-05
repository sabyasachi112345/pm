import React from "react";
import "../styles/modal.css";

const DeleteModal = ({ onClose, onConfirm }) => {
  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <h3>Confirm Delete</h3>
        <p>Are you sure you want to delete this project?</p>

        <div className="modal-actions">
          <button className="close-btn" onClick={onClose}>Cancel</button>
          <button className="delete-btn" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
