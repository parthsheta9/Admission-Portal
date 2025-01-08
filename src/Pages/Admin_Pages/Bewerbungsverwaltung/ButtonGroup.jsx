import React, { useState } from "react";

const ButtonGroup = ({ document }) => {
  const [showOptions, setShowOptions] = useState(true);
  const [showCheckButton, setShowCheckButton] = useState(false);
  const [showRemoveButton, setShowRemoveButton] = useState(false);

  const handleYesClick = () => {
    console.log(`Yes clicked for ${document}`);
    setShowOptions(false);
    setShowCheckButton(true);
  };

  const handleNoClick = () => {
    console.log(`No clicked for ${document}`);
    setShowOptions(false);
    setShowRemoveButton(true);
  };

  const handleCheckClick = () => {
    console.log(`Check clicked for ${document}`);
    setShowOptions(true);
    setShowCheckButton(false);
  };

  const handleRemoveClick = () => {
    console.log(`Remove clicked for ${document}`);
    setShowOptions(true);
    setShowRemoveButton(false);
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {showOptions ? (
        <>
          <button
            className="course-manage-btn btn-success"
            style={{ background: "#fff" }}
            onClick={handleYesClick}
          >
            <i
              className="fas fa-check-circle fa-lg"
              style={{ color: "#337ab7" }}
            ></i>
          </button>
          <button
            style={{ background: "#fff" }}
            className="course-manage-btn btn-danger"
            onClick={handleNoClick}
          >
            <i className="fas fa-remove fa-lg" style={{ color: "#337ab7" }}></i>
          </button>
          <button
            style={{ background: "#337AB7" }}
            className="course-manage-btn btn-warning"
            onClick={() => console.log(`Editing clicked for ${document}`)}
          >
            <i
              className="fas fa-pencil-alt fa-lg"
              style={{ color: "#fff" }}
            ></i>
          </button>
          <button
            style={{ background: "#5bc0de" }}
            className="course-manage-btn btn-info"
            onClick={() => console.log(`Show clicked for ${document}`)}
          >
            <i className="fas fa-eye fa-lg" style={{ color: "#fff" }}></i>
          </button>
        </>
      ) : (
        <>
          {showCheckButton && (
            <div
              style={{
                display: "flex",
                gap: "10px",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <button
                className="course-manage-btn btn-success"
                onClick={handleCheckClick}
                style={{ background: "#5Cb85C" }}
              >
                <i
                  className="fas fa-check-circle fa-lg"
                  style={{ color: "#fff" }}
                ></i>
              </button>
              <button
                style={{ background: "#337AB7" }}
                className="course-manage-btn btn-warning"
                onClick={() => console.log(`Editing clicked for ${document}`)}
              >
                <i
                  className="fas fa-pencil-alt fa-lg"
                  style={{ color: "#fff" }}
                ></i>
              </button>
            </div>
          )}
          {showRemoveButton && (
            <div
              style={{
                display: "flex",
                gap: "10px",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <button
                className="course-manage-btn btn-danger"
                onClick={handleRemoveClick}
                style={{ background: "#D9534F" }}
              >
                <i
                  className="fas fa-remove fa-lg"
                  style={{ color: "#fff" }}
                ></i>
              </button>
              <button
                style={{ background: "#5bc0de" }}
                className="course-manage-btn btn-info"
                onClick={() => console.log(`Show clicked for ${document}`)}
              >
                <i className="fas fa-eye fa-lg" style={{ color: "#fff" }}></i>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ButtonGroup;
