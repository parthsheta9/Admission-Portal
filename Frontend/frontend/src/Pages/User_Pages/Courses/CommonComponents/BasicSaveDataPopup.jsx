// SaveDataPopup.jsx
import React, { useState } from "react";
import "./BasicSaveDataPopup.css";
import { useNavigate } from "react-router-dom";
import { useCommonFormContext } from "../../../../contexts/CommonFormContext";

const SaveDataPopup = ({ sumOfCredits }) => {
  const { isDialogOpen, setIsDialogOpen } = useCommonFormContext();
  const navigate = useNavigate();

  const handleConfirm = () => {
    setIsDialogOpen(false);
    navigate("/FinTaxAcc/further-information");
    console.log("Data saved");
  };

  const handleCancel = () => {
    setIsDialogOpen(false);
    console.log("Save cancelled");
  };

  const handleClose = () => {
    setIsDialogOpen(false);
    console.log("Dialog closed");
  };

  return (
    <div>
      {isDialogOpen && (
        <div>
          <div className="overlay"></div>
          <div className="confirmation-dialog ">
            <div className="modal-content-header">
              <p
                style={{
                  fontSize: "20px",
                  lineHeight: "1.42857143;",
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
              <p className="modal-content-body-text">
                The module services you entered are shown below:
              </p>
              <br />
              <p className="modal-content-body-text">
                In the first section of mathematics, statistics or econometrics
                you have so far entered {sumOfCredits} credits of the minimum 12
                credits required.
              </p>
              <br />
              <p className="modal-content-body-text">
                In the second section of business administration and economics,
                you have so far entered 0 credits of the minimum required 60
                credits.
              </p>
              <br />
              <p className="modal-content-body-text">
                In the 3rd section Unicorn Research you have so far entered 0
                credits of the minimum 10 credits required.
              </p>
              <br />
              <p className="modal-content-body-text">
                After saving you will be redirected to the last page of the
                application form.
              </p>
              <br />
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
