import React, { useState } from "react";

const MESModule4 = () => {
  const [forms, setForms] = useState([0]);

  const addForm = () => {
    const newFormIndex = forms.length;
    setForms([...forms, newFormIndex]);
  };

  const deleteForm = (formIndex) => {
    // Filter out the form with the matching index
    setForms(forms.filter((index) => index !== formIndex));
  };

  return (
    <div style={{ marginTop: "40px" }}>
      <p style={{ fontSize: "22px" }}>Internships</p>
      <div className="line"></div>
      <div>
        <p style={{ marginTop: "20px" }}>
          Please indicate the three most important internships here:
        </p>

        <div>
          {forms.map((formIndex, index) => (
            <form
              style={{ padding: "0px" }}
              className="profile-form"
              key={formIndex}
            >
              <p style={{ marginTop: "15px", fontWeight: "bold" }}>
                {index + 1}. Internship
              </p>
              <div className="form-group">
                <label htmlFor={`company-${formIndex}`}>
                  Name of the company / institution
                </label>
                <input
                  className="input-design"
                  type="text"
                  id={`company-${formIndex}`}
                />

                <label htmlFor={`Branch-${formIndex}`}>Branch</label>
                <input
                  className="input-design"
                  type="text"
                  id={`Branch-${formIndex}`}
                />

                <label htmlFor={`activity-${formIndex}`}>
                  Department or area of ​​activity
                </label>
                <input
                  className="input-design"
                  type="text"
                  id={`activity-${formIndex}`}
                />

                <label htmlFor={`city-${formIndex}`}>City</label>
                <input
                  className="input-design"
                  type="text"
                  id={`city-${formIndex}`}
                />

                <label htmlFor={`Country-${formIndex}`}>Country</label>
                <input
                  className="input-design"
                  type="text"
                  id={`Country-${formIndex}`}
                />
                <label htmlFor={`duration-${formIndex}`}>Duration</label>
                <input
                  className="input-design"
                  type="number"
                  id={`duration-${formIndex}`}
                />

                <label htmlFor={`activity-${formIndex}`}>
                  Brief description of the activity (e.g. research, preparation
                  of presentation documents)
                </label>
                <textarea
                  style={{
                    width: "100%",
                    height: "100px",
                    padding: "20px",
                    boxSizing: "border-box",
                  }}
                  type="text"
                  name="activity"
                  placeholder="Brief description of the activity"
                />

                {index !== 0 && (
                  <div className="delete-button-wrapper">
                    <button
                      type="button"
                      onClick={() => deleteForm(formIndex)}
                      className="dynamic-input-element delete-btn"
                    >
                      Delete Internship
                    </button>
                  </div>
                )}
              </div>
            </form>
          ))}
          <div className="dynamic-input-btn-container">
            <button
              className="dynamic-input-btn"
              style={{ marginRight: "65px" }}
              onClick={addForm}
            >
              Add Internship
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MESModule4;
