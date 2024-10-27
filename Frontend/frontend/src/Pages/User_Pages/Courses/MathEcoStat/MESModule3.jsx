import React, { useState } from "react";

const MESModule3 = () => {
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
      <p style={{ fontSize: "22px" }}>Study abroad</p>
      <div className="line"></div>
      <div>
        <p style={{ marginTop: "20px" }}>
          Study in a country other than that specified for the degree on the
          first page:
        </p>

        <div>
          {forms.map((formIndex, index) => (
            <form
              style={{ padding: "0px" }}
              className="profile-form"
              key={formIndex}
            >
              <p style={{ marginTop: "15px", fontWeight: "bold" }}>
                {index + 1}. Study abroad
              </p>
              <div className="form-group">
                <label htmlFor={`duration-${formIndex}`}>
                  Duration of the study abroad in months
                </label>
                <input
                  className="input-design"
                  type="number"
                  id={`duration-${formIndex}`}
                />

                <label htmlFor={`UniName-${formIndex}`}>
                  Name of the college/university
                </label>
                <input
                  className="input-design"
                  type="text"
                  id={`UniName-${formIndex}`}
                />

                <label htmlFor={`faculty-${formIndex}`}>
                  Faculty / Institute
                </label>
                <input
                  className="input-design"
                  type="text"
                  id={`faculty-${formIndex}`}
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

                <label htmlFor={`studyType-${formIndex}`}>
                  Type of study abroad
                </label>
                <select className="input" id={`studyType-${formIndex}`}>
                  <option value="">Please Select</option>
                  <option value="Voluntary">Voluntary</option>
                  <option value="Mandatory">Mandatory</option>
                </select>

                {index !== 0 && (
                  <div className="delete-button-wrapper">
                    <button
                      type="button"
                      onClick={() => deleteForm(formIndex)}
                      className="dynamic-input-element delete-btn"
                    >
                      Delete Study Abroad
                    </button>
                  </div>
                )}
              </div>
            </form>
          ))}
          <div className="dynamic-input-btn-container">
            <button
              className="dynamic-input-btn"
              onClick={addForm}
              style={{ marginRight: "65px" }}
            >
              Add Study Abroad
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MESModule3;
