import React, { useState } from "react";

const ApplicationForm = () => {
  const [formData, setFormData] = useState({
    completedMasterDegree: "",
    failedMasterProgram: "",
    applyingToOtherPrograms: "",
    certificationChecked: "",
    additionalInfo: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prevData) => ({ ...prevData, [name]: checked }));
    } else if (type === "radio" && checked) {
      setFormData((prevData) => ({ ...prevData, [name]: value }));
    } else {
      setFormData((prevData) => ({ ...prevData, [name]: value }));
    }
  };

  const handleSubmit = () => {
    // Perform actions upon form submission, e.g., send data to the server
    console.log("Form submitted:", formData);
  };

  return (
    <div style={{ marginTop: "70px" }}>
      <div>
        <label>
          1) Have you successfully completed a Master’s Degree or an equivalent
          program closely-related to the Master Degree program in Development
          Economics?
          <select
            name="completedMasterDegree"
            value={formData.completedMasterDegree}
            onChange={handleChange}
          >
            <option value="">Select...</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </label>
        {formData.completedMasterDegree === "Yes" && (
          <div>
            <label>
              At which college or university?
              <input
                type="text"
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleChange}
              />
            </label>
          </div>
        )}
      </div>

      <div>
        <label>
          2) Have you already definitively failed a closely related Master's
          program and lost your examination entitlement?
          <select
            name="failedMasterProgram"
            value={formData.failedMasterProgram}
            onChange={handleChange}
          >
            <option value="">Select...</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </label>
        {formData.failedMasterProgram === "Yes" && (
          <div>
            <label>
              At which college or university?
              <input
                type="text"
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleChange}
              />
            </label>
          </div>
        )}
      </div>

      <div>
        <label>
          3) Are you applying for other Master Degree programs at this
          university or another?
          <select
            name="applyingToOtherPrograms"
            value={formData.applyingToOtherPrograms}
            onChange={handleChange}
          >
            <option value="">Select...</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </label>
        {formData.applyingToOtherPrograms === "Yes" && (
          <div>
            <label>
              Which other study programs are you applying for (name of program,
              name of university or college)?
              <input
                type="text"
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleChange}
              />
            </label>
          </div>
        )}
      </div>

      <div>
        <label>
          I am applying in accordance with the information I have provided
          above. I certify that the statements I have made in this application
          are complete and true.
          <input
            type="radio"
            name="certificationChecked"
            value="true"
            checked={formData.certificationChecked === "true"}
            onChange={handleChange}
          />
        </label>
      </div>

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default ApplicationForm;
