import React, { useState } from "react";
import "./Module.css";

const Module2 = () => {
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

    // Use a regular expression to allow only numeric input for "credits"
    updatedData[i][name] =
      name === "credits" ? value.replace(/[^0-9]/g, "") : value;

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
    <div>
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
            name="moduleTitle"
            className="dynamic-input-element"
            value={val.moduleTitle}
            placeholder="Name of the Module"
            onChange={(e) => handleChange(e, i)}
            required={i < 1}
          />

          <input
            name="nameOfTheUniversity"
            className="dynamic-input-element"
            placeholder="Sonstige"
            value={val.nameOfTheUniversity}
            onChange={(e) => handleChange(e, i)}
            required={i < 1}
          />

          <input
            name="credits"
            placeholder="Number of ECTS"
            className="dynamic-input-element"
            value={val.credits}
            onChange={(e) => handleChange(e, i)}
            required={i < 1}
            pattern="[0-9]*" // Specify a pattern to allow only numeric input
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
  );
};

export default Module2;
