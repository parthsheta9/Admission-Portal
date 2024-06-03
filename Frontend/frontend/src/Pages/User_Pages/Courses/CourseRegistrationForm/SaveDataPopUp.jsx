import React from "react";

const BasicSaveDataPopup = ({
  setIsDialogOpen,
  isDialogOpen,
  sumOfCredits,
}) => {
  console.log("BasicSaveDataPopup rendering", { isDialogOpen, sumOfCredits });

  const handleConfirm = () => {
    setIsDialogOpen(false);
    console.log("Data confirmed and saved");
  };

  const handleCancel = () => {
    setIsDialogOpen(false);
    console.log("Save cancelled");
  };

  const handleClose = () => {
    setIsDialogOpen(false);
    console.log("Dialog closed");
  };

  if (!isDialogOpen) return null;

  return (
    <div
      className="overlay"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        className="confirmation-dialog"
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "5px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        }}
      >
        <div className="modal-content-header">
          <p>
            Your data will now be temporarily stored until the application has
            been sent.
          </p>
          <button onClick={handleClose}>× Close</button>
        </div>
        <div className="modal-content-body">
          <p>The module services you entered are shown below:</p>
          <p>
            In the first section of mathematics, statistics or econometrics you
            have so far entered 0 credits of the minimum 12 credits required.
          </p>
          <p>
            In the second section of business administration and economics, you
            have so far entered {sumOfCredits} credits of the minimum required
            60 credits.
          </p>
        </div>
        <div className="modal-content-footer">
          <button onClick={handleCancel}>Back</button>
          <button onClick={handleConfirm}>Confirm</button>
        </div>
      </div>
    </div>
  );
};

export default BasicSaveDataPopup;
