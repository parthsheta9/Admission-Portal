import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

const EnterModule = ({ open, onClose, selectedModule, onSave }) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  // Set form values when editing a module
  useEffect(() => {
    if (selectedModule) {
      setValue("moduleName", selectedModule.moduleName || "");
      setValue("university", selectedModule.university || "");
      setValue("credits", selectedModule.credits || "");
      setValue(
        "studyProgram",
        selectedModule.studyProgram || "Business Informatics"
      );
      setValue("level", selectedModule.level || "low academic level");
    } else {
      reset(); // Reset form if no selected module
    }
  }, [selectedModule, setValue, reset]);

  const onSubmit = (data) => {
    onSave(data); // Save the module data
    onClose(); // Close the modal after saving
  };

  if (!open) return null; // Do not render the form if it is not open

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>
          {selectedModule
            ? `Edit Module: ${selectedModule.moduleName}`
            : "Enter New Accepted Module"}
        </h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="modal-body">
            <label>Module Name:</label>
            <input
              type="text"
              placeholder="Enter module name..."
              {...register("moduleName", {
                required: "Module name is required",
              })}
            />
            {errors.moduleName && <span>{errors.moduleName.message}</span>}

            <label>University:</label>
            <input
              type="text"
              placeholder="Enter university..."
              {...register("university", {
                required: "University is required",
              })}
            />
            {errors.university && <span>{errors.university.message}</span>}

            <label>Credits:</label>
            <input
              type="text"
              placeholder="Enter credits..."
              {...register("credits", { required: "Credits are required" })}
            />
            {errors.credits && <span>{errors.credits.message}</span>}

            <label>For Study Program:</label>
            <select
              {...register("studyProgram")}
              className="dynamic-input-element"
            >
              <option value="Business Informatics">Business Informatics</option>
              {/* Add more study programs if needed */}
            </select>

            <label>Scientific Level:</label>
            <select {...register("level")} className="dynamic-input-element">
              <option value="low academic level">Low academic level</option>
              <option value="medium academic level">
                Medium academic level
              </option>
              <option value="high academic level">High academic level</option>
            </select>
          </div>

          <div className="EditCourseButton">
            <button
              type="button"
              className="dynamic-input-btn"
              style={{
                background: "#FFFFFF",
                color: "#333333",
                border: "1px grey solid",
              }}
              onClick={onClose}
            >
              Close
            </button>
            <button
              type="button"
              className="dynamic-input-btn"
              style={{ background: "#337AB7" }}
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EnterModule;
