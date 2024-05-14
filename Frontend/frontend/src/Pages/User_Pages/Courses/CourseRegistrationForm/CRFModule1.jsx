import React, { useState } from "react";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";

const CRFModule1 = () => {
  const [courseRegFormData, setCourseRegFormData] = useState({
    successfulModules30Credits: "",
    creditsInTest2: "",
    creditsInTest3: "",
  });

  const handleChangeForm = (e) => {
    setCourseRegFormData({
      ...courseRegFormData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form>
      <b>1. Query about completed modules in Test (Requirements)</b>
      <div style={{ marginTop: "40px" }} className="form-group">
        <label>
          Successful passed modules in Test to the extent of a total of at least
          30 credits
        </label>
        <select
          name="successfulModules30Credits"
          value={courseRegFormData?.successfulModules30Credits}
          onChange={handleChangeForm}
          className="input-design"
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      <div className="form-group" style={{ marginTop: "20px" }}>
        <label>At least 18 credits in Test 2: </label>
        <select
          name="creditsInTest2"
          value={courseRegFormData?.creditsInTest2}
          onChange={handleChangeForm}
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      <div className="form-group" style={{ marginTop: "20px" }}>
        <label>At least 6 credits in Test 3: </label>
        <select
          name="creditsInTest3"
          value={courseRegFormData?.creditsInTest3}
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

export default CRFModule1;
