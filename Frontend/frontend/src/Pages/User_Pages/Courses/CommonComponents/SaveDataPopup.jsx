import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCommonFormContext } from "../../../../contexts/CommonFormContext";
import "./SaveDataPopup.css";

const SaveDataPopup = ({ headerText = "", bodyText = [] }) => {
  const {
    isDialogOpen,
    setIsDialogOpen,
    totalCreditsModules1,
    totalCreditsModules2,
  } = useCommonFormContext();

  const navigate = useNavigate();
  const [isClosing, setIsClosing] = useState(false);

  const handleConfirm = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsDialogOpen(false);
      setIsClosing(false);
      navigate("/FinTaxAcc/further-information");
      console.log("Data saved");
    }, 500); // Match this duration to your CSS animation duration
  };

  const handleCancel = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsDialogOpen(false);
      setIsClosing(false);
      console.log("Save cancelled");
    }, 500); // Match this duration to your CSS animation duration
  };

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsDialogOpen(false);
      setIsClosing(false);
      console.log("Dialog closed");
    }, 500); // Match this duration to your CSS animation duration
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
                  fontSize: "20px",
                  lineHeight: "1.42857143",
                  marginTop: "10px",
                }}
              >
                Your data will now be temporarily stored until the application
                has been sent.
              </p>
              <button className="close-button" onClick={handleClose}>
                ×
              </button>
            </div>
            <div className="modal-content-body">
              {bodyText.map((text, index) => (
                <p
                  key={index}
                  style={{ margin: "30px" }}
                  className="modal-content-body-text"
                >
                  {text}
                </p>
              ))}
            </div>
            <div className="modal-content-footer">
              <div>
                <button
                  onClick={handleCancel}
                  className="continue-btn"
                  style={{
                    margin: "0px",
                    backgroundColor: "white",
                    border: "1px solid grey",
                    color: "#333333",
                  }}
                >
                  Back
                </button>
              </div>
              <div>
                <button
                  onClick={handleConfirm}
                  className="continue-btn"
                  style={{ marginBottom: "0px", marginTop: "0px" }}
                >
                  Confirm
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
