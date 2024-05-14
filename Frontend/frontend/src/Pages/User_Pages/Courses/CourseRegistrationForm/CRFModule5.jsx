import React, { useState } from "react";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";

const CRFModule5 = () => {
  const [formData, setFormData] = useState({
    selectedLanguage: "",
    input1: "",
    input2: "",
    input3: "",
    input4: "",
    input5: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  return (
    <div style={{ marginTop: "70px" }}>
      <p style={{ fontSize: "22px" }}>Linguistic proficiency: German</p>
      <div className="line"></div>
      <div className="form-group" style={{ marginTop: "40px" }}>
        <label>German (Level / Proof) </label>
        <select
          name="selectedLanguage"
          value={formData.selectedLanguage}
          onChange={handleChange}
        >
          <option value="">Please Select</option>
          <option value="english">DSH-2</option>
          <option value="spanish">TestDaF-TDN4</option>
          <option value="french">
            Successfully completed German language course of study
          </option>
          <option value="german">Native Speaker</option>
          <option value="italian">Other</option>
          <option value="italian">No Knowledge</option>
        </select>
      </div>
    </div>
  );
};

export default CRFModule5;
