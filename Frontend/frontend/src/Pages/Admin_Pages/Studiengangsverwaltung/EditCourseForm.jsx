import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import "./EditCourseForm.css";

const EditCourseForm = ({ open, onClose, selectedCourse, onSave }) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (selectedCourse) {
      setValue("program", selectedCourse.name_de || "");
      setValue("name_en", selectedCourse.name_en || "");
      setValue("semester", selectedCourse.application_forms.semester || "");
      setValue(
        "language_proficiency",
        selectedCourse.language_proficiency || ""
      );
      setValue("study_abroad", selectedCourse.study_abroad || "");
      setValue("internship", selectedCourse.internship || "");
      setValue("work_experience", selectedCourse.work_experience || "");
      setValue(
        "volunteering_and_leisure",
        selectedCourse.volunteering_and_leisure || ""
      );
      setValue("form_start", selectedCourse.application_forms.form_start || "");
      setValue("form_end", selectedCourse.application_forms.form_end || "");
    } else {
      reset(); // Reset form if no selectedCourse
    }
  }, [selectedCourse, setValue, reset]);

  const onSubmit = (data) => {
    const updatedCourse = {
      name_de: data.program,
      name_en: data.name_en,
      semester: data.semester,
      form_start: data.application_start,
      form_end: data.application_end,
      language_proficiency: data.language_proficiency,
      further_languages: data.further_languages === "Yes",
      study_abroad: data.study_abroad === "Yes",
      internship: data.internship === "Yes",
      work_experience: data.work_experience === "Yes",
      volunteering_and_leisure: data.volunteering_and_leisure === "Yes",
    };

    console.log(updatedCourse); // Logs the required format
    onSave(updatedCourse); // Calls the save handler
  };

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Edit {selectedCourse?.name || "Course"}</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="modal-body">
            <p>
              Please complete all fields to complete the planning successfully.
            </p>

            <label>Study program:</label>
            <input
              type="text"
              style={{ background: "#EEEEEE" }}
              value={selectedCourse?.name_de || ""}
              readOnly
              {...register("program")}
            />

            <label>English name of the course:</label>
            <input type="text" {...register("name_en")} />

            <label>About the semester:</label>
            <select type="text" {...register("semester")}>
              <option>summer semester 2024</option>
              <option>winter semester 2024/2025</option>
            </select>

            <label>Language certificate:</label>
            <select type="text" {...register("language_proficiency")}>
              <option>German (Compulsory)</option>
              <option>English (Compulsory)</option>
              <option>German and English (Compulsory)</option>
              <option>German or English (Compulsory)</option>
            </select>

            <label>Show more language certificates:</label>
            <select {...register("further_languages")}>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>

            <label>Study abroad inquiries:</label>
            <select {...register("study_abroad")}>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>

            <label>Query internships:</label>
            <select {...register("internship")}>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>

            <label>Query professional experience:</label>
            <select {...register("work_experience")}>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>

            <label>Query extracurricular interests and activities:</label>
            <select {...register("volunteering_and_leisure")}>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>

            <label>Application start:</label>
            <input type="datetime-local" {...register("application_start")} />

            <label>Application deadline:</label>
            <input type="datetime-local" {...register("application_end")} />
          </div>

          <div className="EditCourseButton">
            <button
              className="dynamic-input-btn"
              type="button"
              onClick={() => reset()}
              style={{ background: "#D9534F" }}
            >
              Reset
            </button>
            <button
              type="submit"
              className="dynamic-input-btn"
              style={{ background: "#337AB7" }}
            >
              Save
            </button>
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
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditCourseForm;
