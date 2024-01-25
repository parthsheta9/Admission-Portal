import React, { useState } from "react";

const Module6 = () => {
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
      <button onClick={handleClick}>Add</button>
      {data.map((val, i) => (
        <div key={i}>
          <label>Language</label>
          <input
            name="Language"
            value={val.Language}
            placeholder="Name of the Language"
            onChange={(e) => handleChange(e, i)}
            required={i < 1}
          />

          <label>
            language Level
            <select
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
          </label>
          <label>Proof/Certificate</label>
          <input
            name="Proof/Certificate"
            placeholder="Name of the proof/Certificate"
            value={val.Proof_Certificate}
            onChange={(e) => handleChange(e, i)}
            required={i < 1}
          />

          {i >= 1 && <button onClick={() => handleDelete(i)}>Delete</button>}
        </div>
      ))}
      <label>
        (e.g. offices in clubs, social and church services, hobbies, sports,
        etc.)
        <input
          type="text"
          name="input1"
          placeholder="External interests and activities"
          value={interest.External_interest}
          onChange={handleChange}
        />
      </label>
    </div>
  );
};

export default Module6;
