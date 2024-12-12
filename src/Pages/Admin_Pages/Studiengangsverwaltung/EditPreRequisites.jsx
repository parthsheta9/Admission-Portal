import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { CKEditor } from "@ckeditor/ckeditor5-react";

const EditPreRequisites = ({ open, onClose, selectedModule, onSave }) => {
  const { register, handleSubmit, setValue, reset } = useForm();

  const editorConfig = {
    toolbar: {
      items: [
        "fontSize",
        "bold",
        "italic",
        "underline",
        "subscript",
        "superscript",
        "|",
        "alignment",
        "bulletedList",
        "numberedList",
        "outdent",
        "indent",
        "|",
        "specialCharacters",
        "mathEquation",
      ],
      shouldNotGroupWhenFull: true,
    },

    removePlugins: [
      "CKFinderUploadAdapter",
      "CKFinder",
      "EasyImage",
      "Image",
      "ImageCaption",
      "ImageStyle",
      "ImageToolbar",
      "ImageUpload",
      "MediaEmbed",
      "Link",
    ],

    style: {
      toolbar: {
        display: "flex",
        background: "#f8f9fa",
        border: "1px solid #ccc",
        padding: "8px",
      },
    },
  };

  useEffect(() => {
    if (selectedModule) {
      setValue("name_de", selectedModule.subject || "");
      setValue("credits", selectedModule.credits || "");
      setValue("part_name_de", selectedModule.part_name_de || "");
      setValue("part_credits", selectedModule.part_credits || "");
    } else {
      reset();
    }
  }, [selectedModule, setValue, reset]);

  const onSubmit = (data) => {
    console.log(data);
    onSave(data);
    onClose();
  };

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>
          Edit prerequisites for the subject(s) {""}
          {selectedModule?.subject_total || ""}
        </h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="modal-body">
            <label>Academic subject:</label>
            <input type="text" {...register("name_de")} />

            <label>Credits:</label>
            <input type="number" {...register("credits")} />

            <label>
              Do you want to use modules related to the subject for the ranking?
            </label>
            <select {...register("ranking")}>
              <option value="initial">Please Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            <p style={{ marginTop: "20px", marginBottom: "20px" }}>
              A detailed query about a single area within the subject will only
              be queried if specified here.
            </p>

            <label>Sub-area:</label>
            <input type="text" {...register("part_name_de")} />

            <label>Credits (sub-area):</label>
            <input type="number" {...register("part_credits")} />

            <label>Sub-section:</label>
            <input type="text" {...register("sub_part_name_de")} />

            <label>Credits (sub-section):</label>
            <input type="number" {...register("sub_part_credits")} />

            <label>
              Do you want to use associated modules from the sub-area for the
              ranking?
            </label>
            <select {...register("rankingUseSubArea")}>
              <option value="initial">Please Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>

            <label>Description text (above):</label>
            <CKEditor
              editor={ClassicEditor}
              config={editorConfig}
              data=""
              onChange={(event, editor) => {
                const data = editor.getData();
                setValue("descriptionAbove", data);
              }}
              id="description_de"
            />

            <label>Description text (below):</label>

            <CKEditor
              editor={ClassicEditor}
              config={editorConfig}
              data=""
              onChange={(event, editor) => {
                const data = editor.getData();
                setValue("descriptionBelow", data);
              }}
              id="part_description_de"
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

export default EditPreRequisites;
