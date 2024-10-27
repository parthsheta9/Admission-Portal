import React, { useState } from "react";
import "./Module.css";

const CRFModule4 = () => {
  const [data, setData] = useState([
    {
      moduleTitle: "",
      nameOfTheUniversity: "",
      credits: "",
    },
  ]);

  const handleClick = () => {
    setData([
      ...data,
      { moduleTitle: "", nameOfTheUniversity: "", credits: "" },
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

  return (
    <div style={{ marginTop: "70px" }}>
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
        <div>Modules</div>
        <div>University</div>
        <div>ECTS</div>
      </div>
      <div className="line"></div>

      {data.map((val, i) => (
        <div className="dynamic-input" key={i}>
          <input
            className="dynamic-input-element"
            name="moduleTitle"
            value={val.moduleTitle}
            placeholder="Name of the Module"
            onChange={(e) => handleChange(e, i)}
            required={i < 1}
          />

          <input
            className="dynamic-input-element"
            name="nameOfTheUniversity"
            placeholder="Sonstige"
            value={val.nameOfTheUniversity}
            onChange={(e) => handleChange(e, i)}
            required={i < 1}
          />

          <input
            className="dynamic-input-element"
            name="credits"
            placeholder="Number of ECTS"
            value={val.credits}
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
      <div
        className="dynamic-input-btn-container"
        style={{ marginTop: "40px" }}
      >
        <button className="dynamic-input-btn" onClick={handleClick}>
          Add Module
        </button>
      </div>
    </div>
  );
};

export default CRFModule4;
