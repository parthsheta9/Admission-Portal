import React, { useState } from "react";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";

const CRFModule3 = () => {
  const [courseRegFormData, setCourseRegFormData] = useState({
    successfulModules20Credits: "",
  });

  const handleChangeForm = (e) => {
    setCourseRegFormData({
      ...courseRegFormData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form style={{ marginTop: "70px" }}>
      <b>
        2. Query about completed modules in Mathe, Statistik. Ökonometrie
        (Requirements)
      </b>

      <div className="form-group" style={{ marginTop: "40px" }}>
        <label style={{ fontWeight: "normal" }}>
          Successful passed modules in Mathe, Statistik. Ökonometrie to the
          extent of a total of at least 20 credits
        </label>
        <select
          name="successfulModules30Credits"
          value={courseRegFormData?.successfulModules20Credits}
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

export default CRFModule3;
