// StatusModal.jsx
import React, { useState, useEffect } from "react";

const StatusModal = ({ isOpen, onClose, currentStatus, onSave }) => {
  const [selectedStatus, setSelectedStatus] = useState(currentStatus);

  useEffect(() => {
    setSelectedStatus(currentStatus);
  }, [currentStatus]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="modal-overlay"
      style={{
        position: "fixed",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        className="modal-content"
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "8px",
          minWidth: "300px",
        }}
      >
        <h4 style={{ marginBottom: "20px" }}>Select Status</h4>

        <div
          style={{
            marginBottom: "15px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            style={{
              padding: "8px",
              fontSize: "16px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              width: "100%",
            }}
          >
            <option value="">Select Status</option>
            <option value="initial"> Initial</option>
            <option value="Approved">Approved</option>
            <option value="Selected for Interview">
              Selected for Interview
            </option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div
          className="modal-buttons"
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px",
            marginTop: "20px",
          }}
        >
          <button
            onClick={() => onSave(selectedStatus)}
            style={{
              backgroundColor: "#337AB7",
              color: "white",
              padding: "8px 16px",
              borderRadius: "6px",
              cursor: "pointer",
              height: "45px",
              fontSize: "18px",
            }}
          >
            Save
          </button>
          <button
            onClick={onClose}
            style={{
              backgroundColor: "#fff",
              color: "black",
              border: "1px solid grey",
              padding: "8px 16px",
              borderRadius: "6px",
              cursor: "pointer",
              height: "45px",
              fontSize: "18px",
              width: "90px",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export const getStatusButton = (status, onClick) => {
  const statusConfig = {
    initial: {
      className: "fas fa-info-circle fa-lg icon-white-on-hover",
      backgroundColor: "#5bc0de",
    },
    Approved: {
      className: "fas fa-check-circle fa-lg icon-white-on-hover",
      backgroundColor: "#5cb85c",
    },
    "Selected for Interview": {
      className: "fas fa-info-circle fa-lg icon-white-on-hover",
      backgroundColor: "#f0ad4e",
    },
    Rejected: {
      className: "fas fa-times-circle fa-lg icon-white-on-hover",
      backgroundColor: "#D9534F",
    },
  };

  const config = statusConfig[status] || statusConfig.initial;

  return (
    <button
      className="course-manage-btn icon-btn"
      onClick={onClick}
      style={{
        backgroundColor: config.backgroundColor,
        color: "#fff",
        margin: "5px",
      }}
    >
      <i style={{ color: "#fff" }} className={config.className}></i>
    </button>
  );
};

export default StatusModal;
