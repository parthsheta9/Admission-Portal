import React, { useState } from "react";
import "./SaveDataPopup.css";

const SaveDataPopup = ({
  headerText = "",
  bodyText = [],
  buttonColor,
  isDialogOpen,
  navpath,
  setIsDialogOpen,
  confirmButtonText,
  cancelButtonText,
  handleConfirm,
}) => {
  const [isClosing, setIsClosing] = useState(false);
  {
    /** 
  const handleConfirm = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsDialogOpen(false);
      setIsClosing(false);
      navigate(navPath);
      console.log("Data saved");
    }, 500);
  };
  */
  }

  const handleCancel = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsDialogOpen(false);
      setIsClosing(false);
      console.log("Save cancelled");
    }, 500);
  };

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsDialogOpen(false);
      setIsClosing(false);
      console.log("Dialog closed");
    }, 500);
  };

  return (
    <div>
      {isDialogOpen && (
        <div>
          <div className="overlay"></div>
          <div className={`confirmation-dialog ${isClosing ? "closing" : ""}`}>
            <div className="modal-content-header">
              <p
                style={{
                  fontSize: "22px",
                  lineHeight: "1.42857143",
                  marginTop: "10px",
                  textAlign: "center",
                  fontWeight: "bold",
                }}
              >
                {headerText}
              </p>

              <button
                style={{ marginRight: "20px" }}
                className="close-button"
                onClick={handleClose}
              >
                ×
              </button>
            </div>
            <div className="modal-content-body">
              {bodyText.map((text, index) => (
                <p
                  key={index}
                  style={{
                    margin: "30px",
                    textAlign: "center",
                    textJustify: "inter-word",
                    overflowWrap: "break-word",
                    fontSize: "22px",
                  }}
                  className="modal-content-body-text"
                >
                  {text}
                </p>
              ))}
            </div>
            <div
              className="modal-content-footer"
              style={{
                display: "flex",
                justifyContent: "center",
                padding: "0px",
                marginTop: "20px",
                marginBottom: "20px",
              }}
            >
              <div>
                <button
                  onClick={handleCancel}
                  className="continue-btn"
                  style={{
                    margin: "0px",
                    backgroundColor: "white",
                    border: "1px solid grey",
                    color: "#333333",
                    width: "300px",
                  }}
                >
                  {cancelButtonText}
                </button>
              </div>
              <div>
                <button
                  onClick={handleConfirm}
                  className="continue-btn"
                  style={{
                    marginBottom: "0px",
                    marginTop: "0px",
                    backgroundColor: buttonColor,
                    width: "300px",
                    padding: "15px",
                  }}
                >
                  {confirmButtonText}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SaveDataPopup;
