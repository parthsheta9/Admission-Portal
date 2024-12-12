import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { CKEditor } from "@ckeditor/ckeditor5-react";

const EditDoubleDegreeReq = ({ open, onClose, selectedDegree, onSave }) => {
  const { register, handleSubmit, setValue, reset } = useForm();

  useEffect(() => {
    if (selectedDegree) {
      setValue("university", selectedDegree.university || "");
      setValue("semester", selectedDegree.semester || "");
      setValue("proofLanguage", selectedDegree.proofLanguage || "");
      setValue("proofAchievement", selectedDegree.proofAchievement || "");
      setValue("proofCV", selectedDegree.proofCV || "");
      setValue("motivationLetter", selectedDegree.motivationLetter || "");
      setValue("description", selectedDegree.description || "");
    } else {
      reset();
    }
  }, [selectedDegree, setValue, reset]);

  const onSubmit = (data) => {
    console.log("Saved Data:", data);
    onSave(data);
    onClose();
  };

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Edit Information about the Double Degree</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="modal-body">
            <label>University:</label>
            <input type="text" {...register("university")} />

            <label>In which semester is the double degree offered?</label>
            <select {...register("semester")}>
              <option value="">Please select</option>
              <option value="1">Winter Semester 2024</option>
              <option value="2">Summer Semester 2024</option>
              <option value="3">Winter Semester 2023</option>
              <option value="4">Summer Semester 2023</option>
            </select>

            <label>Request proof of language proficiency (English):</label>
            <select {...register("proofLanguage")}>
              <option value="">Please select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>

            <label>Request proof of achievement (English):</label>
            <select {...register("proofAchievement")}>
              <option value="">Please select</option>
              <option value="yes">Yes</option>
              <option value="no">No </option>
            </select>

            <label>Request CV (English):</label>
            <select {...register("proofCV")}>
              <option value="">Please select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>

            <label>Request a motivation letter:</label>
            <select {...register("motivationLetter")}>
              <option value="">Please select</option>
              <option value="german">German</option>
              <option value="english">English</option>
              <option value="noQuery">No Query</option>
            </select>

            <label>Description text:</label>
            <CKEditor
              editor={ClassicEditor}
              config={{
                toolbar: [
                  "heading",
                  "|",
                  "bold",
                  "italic",
                  "underline",
                  "strikethrough",
                  "|",
                  "fontSize",
                  "fontColor",
                  "fontBackgroundColor",
                  "|",
                  "link",
                  "bulletedList",
                  "numberedList",
                  "|",
                  "insertTable",
                  "blockQuote",
                  "undo",
                  "redo",
                  "|",
                  "alignment",
                  "indent",
                  "outdent",
                ],
              }}
              data=""
              onChange={(event, editor) => {
                const data = editor.getData();
                setValue("description", data);
              }}
            />

            <div className="EditCourseButton" style={{ padding: "0px" }}>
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
                className="dynamic-input-btn"
                style={{ background: "#337AB7" }}
                type="submit"
              >
                Save
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditDoubleDegreeReq;
