import React from "react";

const MESModule5 = () => {
  return (
    <div style={{ marginTop: "40px" }}>
      <form style={{ padding: "0px" }} className="profile-form">
        <p style={{ fontSize: "22px" }}>Professional training</p>
        <div className="line"></div>

        <div className="form-group">
          <label htmlFor="typeProTraining">Type of professional training</label>
          <input className="input-design" type="number" id="typeProTraining" />

          <label htmlFor="trainingCompany">Training company</label>
          <input className="input-design" type="text" id="trainingCompany" />

          <label htmlFor="branch">Branch</label>
          <input className="input-design" type="text" id="branch" />

          <label htmlFor="activity">Department or area of ​​activity</label>
          <input className="input-design" type="text" id="activity" />

          <label htmlFor="duration">Duration of in-company training</label>
          <input className="input-design" type="number" id="duration" />

          <label htmlFor="city">City</label>
          <input className="input-design" type="text" id="city" />

          <label htmlFor="Country">Country</label>
          <input className="input-design" type="text" id="Country" />
        </div>
      </form>
    </div>
  );
};

export default MESModule5;
