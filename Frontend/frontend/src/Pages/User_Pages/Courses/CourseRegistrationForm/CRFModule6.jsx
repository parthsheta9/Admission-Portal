import React, { useState } from "react";
import "./Module.css";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";

const CRFModule6 = () => {
  const [data, setData] = useState([
    {
      Language: "",
      Language_level: "",
      Proof_Certificate: "",
    },
  ]);

  const [interest, setInterest] = useState([
    {
      External_interest: "",
    },
  ]);

  const handleClick = () => {
    setData([
      ...data,
      { Language: "", Language_level: "", Proof_Certificate: "" },
    ]);
  };

  const handleDelete = (i) => {
    if (i >= 1) {
      const updatedData = [...data];
      updatedData.splice(i, 1);
      setData(updatedData);
    }
  };

  const handleTextInputChange = (e) => {
    const { name, value } = e.target;
    setInterest((prevData) => ({ ...prevData, [name]: value }));
  };

  return (
    <div style={{ marginTop: "70px" }}>
      <p style={{ fontSize: "22px" }}>Additional language skills</p>
      <div className="line"></div>
      <div style={{ marginTop: "40px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "300px",
            marginBottom: "10px",
            fontWeight: "bold",
            marginRight: "90px",
          }}
        >
          <div>Language</div>
          <div> language Level</div>
          <div>Proof/Certificate</div>
        </div>
        {data.map((i) => (
          <div className="dynamic-input" key={i}>
            <input
              className="dynamic-input-element"
              name="Language"
              placeholder="Name of the Language"
              required={i < 1}
            />

            <select className="dynamic-input-element" name="selectedOption">
              <option value="">Please Select</option>
              <option value="I">I (Introduction)</option>
              <option value="II">II(Intermediate)</option>
              <option value="III">III(Advanced)</option>
              <option value="IV">Mother Language</option>
            </select>

            <input
              className="dynamic-input-element"
              name="Proof/Certificate"
              placeholder="Name of the proof/Certificate"
              required={i < 1}
            />
            {i < 1 && <button className="dynamic-input-element">-</button>}
            {i >= 1 && (
              <button
                className="dynamic-input-element delete-btn"
                onClick={() => handleDelete(i)}
              >
                Delete
              </button>
            )}
          </div>
        ))}
        <div
          className="dynamic-input-btn-container"
          style={{ marginTop: "40px" }}
        >
          <button className="dynamic-input-btn" onClick={handleClick}>
            Add Module
          </button>
        </div>
      </div>
    </div>
  );
};

export default CRFModule6;
