import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

const EditDocRequirements = ({ open, onClose, selectedDoc, onSave }) => {
  const { register, handleSubmit, setValue, reset } = useForm();

  useEffect(() => {
    if (selectedDoc) {
      setValue("name_de", selectedDoc.name_de || "");
      setValue("description_de", selectedDoc.description_de || "");
      setValue("description_en", selectedDoc.description_en || "");
    } else {
      reset();
    }
  }, [selectedDoc, setValue, reset]);

  const onSubmit = (data) => {
    console.log("Saved Data:", data);
    onSave(data);
    onClose();
  };
  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Edit document</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="modal-body">
            <label>Name of the document</label>
            <input type="text" {...register("name_de")} />

            <label>Description text: (German)</label>
            <textarea
              style={{ height: "150px" }}
              {...register("description_de")}
              placeholder="Any text can be inserted here to describe the requirement."
            />

            <label>Description text: (English)</label>
            <textarea
              style={{ height: "150px" }}
              {...register("description_en")}
              placeholder="Any text can be inserted here to describe the requirement."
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
export default EditDocRequirements;
