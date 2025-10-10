import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import {
  getEditPreRequisitesData,
  editRequirement,
} from "../../../Apis/Admin_APIs/StudiengangsVerwaltug_APIs";
import LoadingAnimation from "../../User_Pages/LoadingAnimation/LoadingAnimation";
import "@ckeditor/ckeditor5-build-classic/build/translations/de";
import { useToastError } from "../../../contexts/ToastErrorContext";

const EditPreRequisites = ({
  open,
  onClose,
  selectedModule,
  onSave,
  application_form_id,
  requirement_id,
}) => {
  const { register, handleSubmit, setValue, reset, watch } = useForm();
  const queryClient = useQueryClient();
  console.log(application_form_id);
  const [closing, setClosing] = useState(false);
  const { showToastSuccess, showToastError } = useToastError();

  const {
    data: editPreRequisitesDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["editPreRequisitesData", requirement_id],
    queryFn: () => getEditPreRequisitesData(requirement_id),
    enabled: Boolean(requirement_id),
  });

  const editorConfig = {
    toolbar: {
      items: [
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
    ],
  };

  useEffect(() => {
    if (editPreRequisitesDataResponse?.data) {
      console.log(
        editPreRequisitesDataResponse?.data,
        "editPreRequisitesDataResponse?.data"
      );
      setValue("name_de", selectedModule?.name_de || "");
      setValue("name_en", editPreRequisitesDataResponse?.data.name_en || "");
      setValue(
        "credits_scientific_level",
        editPreRequisitesDataResponse?.data.credits_scientific_level || ""
      );
      setValue("credits", selectedModule?.credits || "");
      setValue(
        "ranking",
        editPreRequisitesDataResponse?.data.ranking ? "yes" : "no"
      );

      setValue(
        "part_ranking",
        editPreRequisitesDataResponse?.data.part_ranking ? "yes" : "no"
      );
      setValue(
        "sub_part_ranking",
        editPreRequisitesDataResponse?.data.sub_part_ranking ? "yes" : "no"
      );
      setValue("part_name_de", selectedModule?.part_name_de || "");
      setValue(
        "part_name_en",
        editPreRequisitesDataResponse?.data.part_name_en || ""
      );
      setValue(
        "part_credits_scientific_level",
        editPreRequisitesDataResponse?.data.part_credits_scientific_level || ""
      );
      setValue("part_credits", selectedModule?.part_credits || "");
      setValue(
        "sub_part_name_de",
        editPreRequisitesDataResponse?.data.sub_part_name_de || ""
      );
      setValue(
        "sub_part_name_en",
        editPreRequisitesDataResponse?.data.sub_part_name_en || ""
      );
      setValue(
        "sub_part_credits_scientific_level",
        editPreRequisitesDataResponse?.data.sub_part_credits_scientific_level ||
          ""
      );
      setValue(
        "sub_part_credits",
        editPreRequisitesDataResponse?.data.sub_part_credits || ""
      );
      setValue(
        "description_de",
        editPreRequisitesDataResponse?.data.description_de || ""
      );
      setValue(
        "description_en",
        editPreRequisitesDataResponse?.data.description_en || ""
      );
      setValue(
        "part_description_de",
        editPreRequisitesDataResponse?.data.part_description_de || ""
      );
      setValue(
        "part_description_en",
        editPreRequisitesDataResponse?.data.part_description_en || ""
      );
    } else {
      reset();
    }
  }, [editPreRequisitesDataResponse, setValue, reset]);

  const mutation = useMutation({
    mutationFn: editRequirement,
    onSuccess: (data) => {
      console.log("Successfully updated requirement:", data);
      showToastSuccess("Anforderung erfolgreich aktualisiert");
      console.log(data);
      onSave(data);
      onClose();
    },
    onError: (error) => {
      console.error("Error updating requirement:", error);
    },
  });

  const onSubmit = (data) => {
    const isNew = !requirement_id; // Check if this is a new prerequisite

    const payload = {
      id: isNew ? null : requirement_id, // If new, set id to null
      application_form_id,
      ranking: data.ranking === "yes",
      name_de: data.name_de || "",
      name_en: data.name_en || "",
      part_name_de: data.part_name_de || "",
      part_name_en: data.part_name_en || "",
      part_show: data.part_show === "yes",
      part_ranking: data.part_ranking === "yes",
      sub_part_show: data.sub_part_show === "yes",
      sub_part_ranking: data.sub_part_ranking === "yes",
      sub_part_name_de: data.sub_part_name_de || "",
      sub_part_name_en: data.sub_part_name_en || "",
      credits: data.credits ? parseInt(data.credits, 10) : null,
      part_credits: data.part_credits ? parseInt(data.part_credits, 10) : null,
      sub_part_credits: data.sub_part_credits
        ? parseInt(data.sub_part_credits, 10)
        : 0,
      credits_scientific_level: data.credits_scientific_level
        ? parseInt(data.credits_scientific_level, 10)
        : 0,
      part_credits_scientific_level: data.part_credits_scientific_level
        ? parseInt(data.part_credits_scientific_level, 10)
        : 0,
      sub_part_credits_scientific_level: data.sub_part_credits_scientific_level
        ? parseInt(data.sub_part_credits_scientific_level, 10)
        : 0,
      description_de: data.description_de || "",
      description_en: data.description_en || "",
      part_description_de: data.part_description_de || "",
      part_description_en: data.part_description_en || "",
    };

    // Call the API
    mutation.mutate(payload, {
      onSuccess: () => {
        queryClient.invalidateQueries(["requirements", application_form_id]);
        onSave(data);
        onClose();
      },
    });
    console.log(payload, "payload");
  };

  const handleClose = () => {
    setClosing(true); // Trigger closing animation
    setTimeout(() => {
      setClosing(false);
      onClose(); // Call the onClose prop after animation ends
    }, 500); // Match the duration of the fade-out animation
  };

  if (!open && !closing) return null;

  if (isError) {
    return <div>There was an error loading the requirements.</div>;
  }

  return (
    <div className="modal-overlay">
      <div className={`modal-content ${closing ? "closing" : ""}`}>
        <div className="modal-content-header">
          <h2>
            Voraussetzungen für das Fach / die Fächer {""}
            {selectedModule?.name_de || ""}
            {""} bearbeiten
          </h2>
          <button className="close-button" onClick={handleClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="modal-body">
            <label>Fach:</label>
            <input type="text" {...register("name_de")} />

            <label>Fach Englisch:</label>
            <input type="text" {...register("name_en")} />

            <label>Credits:</label>
            <input
              type="number"
              onKeyDown={(e) => {
                if (
                  e.key === "e" ||
                  e.key === "E" ||
                  e.key === "+" ||
                  e.key === "-"
                ) {
                  e.preventDefault();
                }
              }}
              onInput={(e) =>
                (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
              }
              {...register("credits")}
            />

            <label> Credits wissenschaftliches Niveau:</label>
            <input
              type="number"
              onKeyDown={(e) => {
                if (
                  e.key === "e" ||
                  e.key === "E" ||
                  e.key === "+" ||
                  e.key === "-"
                ) {
                  e.preventDefault();
                }
              }}
              onInput={(e) =>
                (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
              }
              {...register("credits_scientific_level")}
            />

            <label>
              Wollen Sie dem Fach zugehörige Module für das Ranking nutzen?
            </label>
            <select {...register("ranking")}>
              <option value="" disabled hidden>
                Bitte auswählen
              </option>
              <option value="yes">Ja</option>
              <option value="no">Nein</option>
            </select>

            <p style={{ marginTop: "20px", marginBottom: "20px" }}>
              Eine detaillierte Abfrage über einen einzelnen Bereich innerhalb
              des Faches wird nur abgefragt, wenn hier angegeben.
            </p>

            <label>Teilbereich:</label>
            <input type="text" {...register("part_name_de")} />

            <label>Teilbereich Englisch:</label>
            <input type="text" {...register("part_name_en")} />

            <label>
              Wollen Sie zugehörige Module aus dem Teilbereich für das Ranking
              nutzen?
            </label>
            <select {...register("sub_part_ranking")}>
              <option value="" disabled hidden>
                Bitte auswählen
              </option>
              <option value="yes">Ja</option>
              <option value="no">Nein</option>
            </select>

            <label>Credits (Teilbereich):</label>
            <input
              type="number"
              onKeyDown={(e) => {
                if (
                  e.key === "e" ||
                  e.key === "E" ||
                  e.key === "+" ||
                  e.key === "-"
                ) {
                  e.preventDefault();
                }
              }}
              onInput={(e) =>
                (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
              }
              {...register("part_credits")}
            />

            <label>Teilbereich Credits wissenschaftliches Niveau:</label>
            <input
              type="number"
              onKeyDown={(e) => {
                if (
                  e.key === "e" ||
                  e.key === "E" ||
                  e.key === "+" ||
                  e.key === "-"
                ) {
                  e.preventDefault();
                }
              }}
              onInput={(e) =>
                (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
              }
              {...register("part_credits_scientific_level")}
            />

            <label>Unter-Teilbereich:</label>
            <input type="text" {...register("sub_part_name_de")} />

            <label>Unter-Teilbereich Englisch:</label>
            <input type="text" {...register("sub_part_name_en")} />

            <label>Credits (Unter-Teilbereich):</label>
            <input
              type="number"
              {...register("sub_part_credits")}
              onKeyDown={(e) => {
                if (
                  e.key === "e" ||
                  e.key === "E" ||
                  e.key === "+" ||
                  e.key === "-"
                ) {
                  e.preventDefault();
                }
              }}
              onInput={(e) =>
                (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
              }
            />

            <label>Unter-Teilbereich Credits wissenschaftliches Niveau:</label>
            <input
              type="number"
              onKeyDown={(e) => {
                if (
                  e.key === "e" ||
                  e.key === "E" ||
                  e.key === "+" ||
                  e.key === "-"
                ) {
                  e.preventDefault();
                }
              }}
              onInput={(e) =>
                (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
              }
              {...register("sub_part_credits_scientific_level")}
            />

            <label>Beschreibungstext:</label>
            <CKEditor
              style={{ padding: "10px", minHeight: "200px" }}
              onReady={(editor) => {
                console.log("Editor is ready", editor);
              }}
              onError={(error, { willEditorRestart }) => {
                console.error("CKEditor error:", error);
              }}
              editor={ClassicEditor}
              config={editorConfig}
              data={editPreRequisitesDataResponse?.data.description_de || ""} // Initialize with the API value
              onChange={(event, editor) => {
                const data = editor.getData(); // Get the current content of the editor
                setValue("description_de", data); // Update the form state
              }}
              id="description_de"
            />

            <label>Beschreibungstext Englisch:</label>
            <CKEditor
              style={{ padding: "10px", minHeight: "200px" }}
              editor={ClassicEditor}
              config={editorConfig}
              data={editPreRequisitesDataResponse?.data.description_en || ""}
              onChange={(event, editor) => {
                const data = editor.getData();
                setValue("description_en", data, { shouldValidate: true });
              }}
              id="description_en"
            />

            <label>Beschreibungstext (unten):</label>
            <CKEditor
              style={{ padding: "10px", minHeight: "200px" }}
              editor={ClassicEditor}
              config={editorConfig}
              data={
                editPreRequisitesDataResponse?.data.part_description_de || ""
              }
              onChange={(event, editor) => {
                const data = editor.getData();
                setValue("part_description_de", data, { shouldValidate: true });
              }}
              id="part_description_de"
            />

            <label>Beschreibungstext Englisch (unten):</label>
            <CKEditor
              style={{ padding: "10px", minHeight: "200px" }}
              editor={ClassicEditor}
              config={editorConfig}
              onReady={(editor) => {
                console.log("Editor is ready", editor);
              }}
              onError={(error, { willEditorRestart }) => {
                console.error("CKEditor error:", error);
              }}
              data={
                editPreRequisitesDataResponse?.data.part_description_en || ""
              }
              onChange={(event, editor) => {
                const data = editor.getData();
                setValue("part_description_en", data, { shouldValidate: true });
              }}
              id="part_description_en"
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
                onClick={handleClose}
              >
                Schließen
              </button>
              <button
                className="dynamic-input-btn"
                style={{ background: "#337AB7" }}
                type="submit"
                disabled={mutation.isLoading}
              >
                {mutation.isLoading ? "Speichern..." : "Speichern"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPreRequisites;
