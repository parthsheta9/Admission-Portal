import React from "react";

const CRFModule7 = () => {
  return (
    <div style={{ marginTop: "40px" }}>
      <p style={{ fontSize: "22px" }}>External interests and activities</p>
      <div className="line"></div>
      <div
        style={{
          display: "flex",
          marginBottom: "20px",
          marginTop: "30px",
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
        }}
        className="form-group"
      >
        <label>
          (e.g. offices in clubs, social and church services, hobbies, sports,
          etc.)
        </label>
        <input
          style={{ width: "555px", height: "74px", justifyContent: "flex-end" }}
          type="text"
          name="input1"
          placeholder="External interests and activities"
        />
      </div>
    </div>
  );
};

export default CRFModule7;
