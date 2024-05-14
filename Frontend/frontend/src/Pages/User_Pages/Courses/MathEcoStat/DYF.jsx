import React, { useState } from "react";

const DynamicForms = () => {
  // Initialize state with a default form index of 0
  const [forms, setForms] = useState([0]);

  const addForm = () => {
    // Use the current length of the forms array to determine the next form index
    const newFormIndex = forms.length;
    setForms([...forms, newFormIndex]);
  };

  const deleteForm = (formIndex) => {
    // Filter out the form with the matching index
    setForms(forms.filter((index) => index !== formIndex));
  };

  return (
    <div>
      {forms.map((formIndex, index) => (
        <form className="profile-form" key={formIndex}>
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

            <label htmlFor={`faculty-${formIndex}`}>Faculty / Institute</label>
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

            {/* Conditional rendering of Delete button */}
            {/* Do not render delete button for the first (default) form */}
            {index !== 0 && (
              <button type="button" onClick={() => deleteForm(formIndex)}>
                Delete
              </button>
            )}
          </div>
        </form>
      ))}
      <button onClick={addForm}>Add New Form</button>
    </div>
  );
};

export default DynamicForms;
