import React, { useState } from "react";

const Module3 = () => {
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
    <form>
      <div>
        <label>
          Successful passed modules in Mathe, Statistik. Ökonometrie to the
          extent of a total of at least 20 credits{" "}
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

export default Module3;
