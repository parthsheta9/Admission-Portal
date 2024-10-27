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
      setValue("courseOfStudy", selectedCourse.name);
      setValue("englishName", selectedCourse.englishName || "");
      setValue("semester", selectedCourse.semester || "");
      setValue("languageCertificate", selectedCourse.languageCertificate || "");
      setValue(
        "studyAbroadInquiries",
        selectedCourse.studyAbroadInquiries || ""
      );
      setValue("internships", selectedCourse.internships || "");
      setValue(
        "professionalExperience",
        selectedCourse.professionalExperience || ""
      );
      setValue("extracurricular", selectedCourse.extracurricular || "");
      setValue("applicationStart", selectedCourse.applicationStart || "");
      setValue("applicationDeadline", selectedCourse.applicationDeadline || "");
    } else {
      reset();
    }
  }, [selectedCourse, setValue, reset]);

  const onSubmit = (data) => {
    onSave(data);
    onClose();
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

            <label>Course of study:</label>
            <input
              type="text"
              style={{ background: "#EEEEEE" }}
              value={selectedCourse?.name || ""}
              readOnly // This makes the field non-editable
              {...register("courseOfStudy", {
                required: "Course of study is required",
              })}
            />
            {errors.courseOfStudy && (
              <span>{errors.courseOfStudy.message}</span>
            )}

            <label>English name of the course:</label>
            <input
              type="text"
              {...register("englishName", {
                required: "English name is required",
              })}
            />
            {errors.englishName && <span>{errors.englishName.message}</span>}

            <label>About the semester:</label>
            <input
              type="text"
              {...register("semester", { required: "Semester is required" })}
            />
            {errors.semester && <span>{errors.semester.message}</span>}

            <label>Language certificate:</label>
            <input
              type="text"
              {...register("languageCertificate", {
                required: "Language certificate is required",
              })}
            />
            {errors.languageCertificate && (
              <span>{errors.languageCertificate.message}</span>
            )}

            <label>Study abroad inquiries:</label>
            <input type="text" {...register("studyAbroadInquiries")} />

            <label>Query internships:</label>
            <input type="text" {...register("internships")} />

            <label>Query professional experience:</label>
            <input type="text" {...register("professionalExperience")} />

            <label>Query extracurricular interests and activities:</label>
            <input type="text" {...register("extracurricular")} />

            <label>Application start:</label>
            <input
              type="datetime-local"
              {...register("applicationStart", {
                required: "Application start is required",
              })}
            />
            {errors.applicationStart && (
              <span>{errors.applicationStart.message}</span>
            )}

            <label>Application deadline:</label>
            <input
              type="datetime-local"
              {...register("applicationDeadline", {
                required: "Application deadline is required",
              })}
            />
            {errors.applicationDeadline && (
              <span>{errors.applicationDeadline.message}</span>
            )}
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

export default EditCourseForm;
