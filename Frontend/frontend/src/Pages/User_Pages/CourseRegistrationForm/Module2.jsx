import React, { useState } from "react";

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
      <button onClick={handleClick}>Add</button>
      {data.map((val, i) => (
        <div key={i}>
          <input
            name="moduleTitle"
            value={val.moduleTitle}
            placeholder="Name of the Module"
            onChange={(e) => handleChange(e, i)}
            required={i < 1}
          />

          <input
            name="nameOfTheUniversity"
            placeholder="Sonstige"
            value={val.nameOfTheUniversity}
            onChange={(e) => handleChange(e, i)}
            required={i < 1}
          />

          <input
            name="credits"
            placeholder="Number of ECTS"
            value={val.credits}
            onChange={(e) => handleChange(e, i)}
            required={i < 1}
            pattern="[0-9]*" // Specify a pattern to allow only numeric input
          />

          {i >= 1 && <button onClick={() => handleDelete(i)}>Delete</button>}
        </div>
      ))}
    </div>
  );
};

export default Module2;
