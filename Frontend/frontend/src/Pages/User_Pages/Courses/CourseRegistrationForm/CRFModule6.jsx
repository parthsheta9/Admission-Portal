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

  const handleClick = () => {
    setData([
      ...data,
      { Language: "", Language_level: "", Proof_Certificate: "" },
    ]);
  };

  const handleDelete = (index) => {
    if (index >= 1) {
      const updatedData = data.filter((_, i) => i !== index);
      setData(updatedData);
    }
  };

  const handleInputChange = (index, e) => {
    const { name, value } = e.target;
    const updatedData = data.map((item, i) =>
      i === index ? { ...item, [name]: value } : item
    );
    setData(updatedData);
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
          <div>Language Level</div>
          <div>Proof/Certificate</div>
        </div>
        {data.map((item, index) => (
          <div className="dynamic-input" key={index}>
            <input
              className="dynamic-input-element"
              name="Language"
              placeholder="Name of the Language"
              value={item.Language}
              onChange={(e) => handleInputChange(index, e)}
              required={index < 1}
            />

            <select
              className="dynamic-input-element"
              name="Language_level"
              value={item.Language_level}
              onChange={(e) => handleInputChange(index, e)}
            >
              <option value="">Please Select</option>
              <option value="I">I (Introduction)</option>
              <option value="II">II (Intermediate)</option>
              <option value="III">III (Advanced)</option>
              <option value="IV">Mother Language</option>
            </select>

            <input
              className="dynamic-input-element"
              name="Proof_Certificate"
              placeholder="Name of the proof/Certificate"
              value={item.Proof_Certificate}
              onChange={(e) => handleInputChange(index, e)}
              required={index < 1}
            />
            {index === 0 ? (
              <button className="dynamic-input-element" disabled>
                -
              </button>
            ) : (
              <button
                className="dynamic-input-element delete-btn"
                onClick={() => handleDelete(index)}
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
            Add Language
          </button>
        </div>
      </div>
    </div>
  );
};

export default CRFModule6;
