import React, { useState } from "react";
import "./Module.css";
import "../ProfileBearbeiten/ProfileBearbeiten";

const Module6 = () => {
  const [selectedOption, setSelectedOption] = useState("");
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

  const handleChange = (e, i) => {
    const { name, value } = e.target;
    const updatedData = [...data];
    updatedData[i][name] = value;
    setData(updatedData);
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
    <div>
      <p style={{ fontSize: "22px" }}>Additional language skills</p>
      <div className="line"></div>
      <div style={{ marginTop: "20px" }}>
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
        {data.map((val, i) => (
          <div className="dynamic-input" key={i}>
            <input
              className="dynamic-input-element"
              name="Language"
              value={val.Language}
              placeholder="Name of the Language"
              onChange={(e) => handleChange(e, i)}
              required={i < 1}
            />

            <select
              className="dynamic-input-element"
              name="selectedOption"
              value={data.selectedOption}
              onChange={handleChange}
            >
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
              value={val.Proof_Certificate}
              onChange={(e) => handleChange(e, i)}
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
        <div className="dynamic-input-btn-container">
          <button className="dynamic-input-btn" onClick={handleClick}>
            Add Module
          </button>
        </div>
      </div>
      <p style={{ fontSize: "22px" }}>External interests and activities</p>
      <div className="line"></div>
      <div
        style={{
          display: "flex",
          marginBottom: "20px",
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
        }}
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
          value={interest.External_interest}
          onChange={handleChange}
        />
      </div>
      <button className="submit-btn" type="submit">
        Continue
      </button>
    </div>
  );
};

export default Module6;
