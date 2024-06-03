import React from "react";
import { useFormContext } from "react-hook-form";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";

const CRFModule5 = ({ errors }) => {
  const { register } = useFormContext();

  return (
    <div style={{ marginTop: "70px" }}>
      <p style={{ fontSize: "22px" }}>Linguistic proficiency: German</p>
      <div className="line"></div>
      <div className="form-group" style={{ marginTop: "40px" }}>
        <label>German (Level / Proof) </label>
        <select
          name="selectedLanguage"
          {...register("selectedLanguage")}
          style={{
            backgroundColor: errors?.selectedLanguage ? "#F8E4E4" : "white",
            borderColor: errors?.selectedLanguage ? "#a94442" : "	#696969",
          }}
        >
          <option value="">Please Select</option>
          <option value="DSH-2">DSH-2</option>
          <option value="TestDaF-TDN4">TestDaF-TDN4</option>
          <option value="Successfully completed German language course of study">
            Successfully completed German language course of study
          </option>
          <option value="Native Speaker">Native Speaker</option>
          <option value="Other">Other</option>
          <option value="No Knowledge">No Knowledge</option>
        </select>
      </div>
    </div>
  );
};

export default CRFModule5;
