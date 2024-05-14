import React, { useState } from "react";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";

const FTAModule3 = () => {
  const [courseRegFormData, setCourseRegFormData] = useState({
    successfulModules10Credits: "",
  });

  const handleChangeForm = (e) => {
    setCourseRegFormData({
      ...courseRegFormData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form style={{ marginTop: "40px" }}>
      <b>3. Query about completed modules in EInhornforschung (Requirements)</b>
      <div className="form-group" style={{ marginTop: "60px" }}>
        <label>
          Successful passed modules in EInhornforschung to the extent of a total
          of at least 10 credits
        </label>
        <select
          name="successfulModules30Credits"
          value={courseRegFormData?.successfulModules10Credits}
          onChange={handleChangeForm}
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>
    </form>
  );
};

export default FTAModule3;
