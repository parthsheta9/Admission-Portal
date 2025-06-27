import React, { useState } from "react";

const ButtonGroup = ({ document, type, showViewButton, onEdit }) => {
  const [showOptions, setShowOptions] = useState(true);
  const [showCheckButton, setShowCheckButton] = useState(false);
  const [showRemoveButton, setShowRemoveButton] = useState(false);

  if (type === "decision") {
    return showOptions ? (
      <div>
        <button
          className="course-manage-btn btn-success"
          style={{ background: "#fff", marginRight: "15px" }}
          onClick={() => {
            setShowOptions(false);
            setShowCheckButton(true);
            console.log(`Yes clicked for ${document}`);
          }}
        >
          <i
            className="fas fa-check-circle fa-lg"
            style={{ color: "#337ab7" }}
          ></i>
        </button>
        <button
          className="course-manage-btn btn-danger"
          style={{ background: "#fff", marginLeft: "15px" }}
          onClick={() => {
            setShowOptions(false);
            setShowRemoveButton(true);
            console.log(`No clicked for ${document}`);
          }}
        >
          <i className="fas fa-remove fa-lg" style={{ color: "#337ab7" }}></i>
        </button>
      </div>
    ) : showCheckButton ? (
      <button
        className="course-manage-btn"
        onClick={() => {
          setShowOptions(true);
          setShowCheckButton(false);
        }}
        style={{ background: "#5cb85c", marginRight: "15px" }}
      >
        <i className="fas fa-check-circle fa-lg" style={{ color: "#fff" }}></i>
      </button>
    ) : (
      <button
        className="course-manage-btn"
        onClick={() => {
          setShowOptions(true);
          setShowRemoveButton(false);
        }}
        style={{ background: "#D9534F", marginRight: "15px" }}
      >
        <i className="fas fa-remove fa-lg" style={{ color: "#fff" }}></i>
      </button>
    );
  }

  // Default to manage (edit/view)
  return (
    <>
      <button
        className="course-manage-btn btn-warning"
        style={{ background: "#337AB7", marginRight: "10px" }}
        onClick={onEdit}
      >
        <i className="fas fa-pencil-alt fa-lg" style={{ color: "#fff" }}></i>
      </button>
      {showViewButton && (
        <button
          className="course-manage-btn btn-info"
          style={{ background: "#5bc0de" }}
          onClick={() => console.log(`Show clicked for ${document}`)}
        >
          <i className="fas fa-eye fa-lg" style={{ color: "#fff" }}></i>
        </button>
      )}
    </>
  );
};

export default ButtonGroup;
