import React, { useState } from "react";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";

const FTAModule1 = () => {
  const [courseRegFormData, setCourseRegFormData] = useState({
    successfulModules30Credits: "",
  });

  const handleChangeForm = (e) => {
    setCourseRegFormData({
      ...courseRegFormData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form>
      <b>
        1. Query about completed modules in Mathematik, Statistik oder
        Ökonometrie (Requirements)
      </b>
      <div className="form-group" style={{ marginTop: "60px" }}>
        <label>
          Successful passed modules in Mathematik, Statistik oder Ökonometrie to
          the extent of a total of at least 12 credits
        </label>
        <select
          name="successfulModules30Credits"
          value={courseRegFormData?.successfulModules30Credits}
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

export default FTAModule1;
