import React, { useState } from "react";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";

const MESModule2 = () => {
  const [courseRegFormData, setCourseRegFormData] = useState({
    creditRequire60: "",
    creditRequire30: "",
    creditRequire18: "",
  });

  const handleChangeForm = (e) => {
    setCourseRegFormData({
      ...courseRegFormData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form style={{ marginTop: "40px" }}>
      <b>2. Query about completed modules in BWL und VWL (Requirements)</b>
      <div style={{ marginTop: "40px" }} className="form-group">
        <label>
          Successful passed modules in BWL und VWL to the extent of a total of
          at least 60 credits
        </label>
        <select
          name="successfulModules60Credits"
          value={courseRegFormData?.creditRequire60}
          onChange={handleChangeForm}
          className="input-design"
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>
      <div style={{ marginTop: "30px" }} className="form-group">
        <label>Under this at least 30 credits in FRS</label>
        <select
          name="successfulModules30Credits"
          value={courseRegFormData?.creditRequire30}
          onChange={handleChangeForm}
          className="input-design"
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>
      <div style={{ marginTop: "30px" }} className="form-group">
        <label>
          Under this at least 18 credits in mittleres und hohes Niveau
        </label>
        <select
          name="successfulModules18Credits"
          value={courseRegFormData?.creditRequire18}
          onChange={handleChangeForm}
          className="input-design"
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>
    </form>
  );
};

export default MESModule2;
