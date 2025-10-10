import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import {
  getEditDoubleDegreeReqData,
  editDoubleDegreeRequirements,
} from "../../../Apis/Admin_APIs/StudiengangsVerwaltug_APIs";
import LoadingAnimation from "../../User_Pages/LoadingAnimation/LoadingAnimation";
import { useUniversityData } from "../../../contexts/UniversityData";
import { useToastError } from "../../../contexts/ToastErrorContext";
import { useTranslation } from "react-i18next";

const EditDoubleDegreeReq = ({
  open,
  onClose,
  onSave,
  semesters,
  application_form_id,
  double_degree_id,
}) => {
  const { register, handleSubmit, setValue, reset } = useForm();
  const { t } = useTranslation();
  const [universityId, setUniversityId] = useState(null);
  const [universitySearchValue, setUniversitySearchValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { mappedUniOptions } = useUniversityData();
  const [closing, setClosing] = useState(false);
  const queryClient = useQueryClient();
  const { showToastError, showToastSuccess } = useToastError();
  const {
    data: editDoubleDegreeReqResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["editDoubleDegreeReqData", double_degree_id],
    queryFn: () => getEditDoubleDegreeReqData(double_degree_id),
    enabled: Boolean(double_degree_id),
    useErrorBoundary: false,
  });
  const mutation = useMutation({
    mutationFn: editDoubleDegreeRequirements,
    onSuccess: (data) => {
      console.log("Successfully updated requirement:", data);
      onSave(data);
      onClose();
      showToastSuccess(t("DATA_SAVED"));
    },
    onError: (error) => {
      console.error("Error updating requirement:", error);
      showToastError("An error occurred while saving the data.");
    },
    useErrorBoundary: false,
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
    if (editDoubleDegreeReqResponse?.data) {
      console.log(
        editDoubleDegreeReqResponse?.data,
        "editDoubleDegreeReqResponse"
      );
    }

    const universityId = editDoubleDegreeReqResponse?.data?.university_id;
    setUniversityId(universityId);
    // Find the matching university from mappedOptions

    if (editDoubleDegreeReqResponse?.data) {
      const foundUni = mappedUniOptions?.find((uni) => uni.id === universityId);
      setUniversitySearchValue(foundUni?.uni_name || "");
      setValue(
        "semester_type",
        editDoubleDegreeReqResponse?.data.semester_type || ""
      );
      setValue(
        "university_certificate",
        editDoubleDegreeReqResponse?.data.university_certificate ? "yes" : "no"
      );
      setValue(
        "english_proficiency",
        editDoubleDegreeReqResponse?.data.english_proficiency ? "yes" : "no"
      );
      setValue(
        "transcript_of_records",
        editDoubleDegreeReqResponse?.data.transcript_of_records ? "yes" : "no"
      );
      setValue(
        "curriculum_vitae",
        editDoubleDegreeReqResponse?.data.curriculum_vitae ? "yes" : "no"
      );
      setValue(
        "motivation_letter_en",
        editDoubleDegreeReqResponse?.data.motivation_letter_en ? "yes" : "no"
      );
      setValue(
        "motivation_letter_de",
        editDoubleDegreeReqResponse?.data.motivation_letter_de ? "yes" : "no"
      );
      setValue(
        "description_de",
        editDoubleDegreeReqResponse?.data.description_de || ""
      );
      setValue(
        "description_de",
        editDoubleDegreeReqResponse?.data.description_en || ""
      );
    } else {
      reset();
    }
  }, [editDoubleDegreeReqResponse?.data, setValue, reset, mappedUniOptions]);

  const handleUniversityInputChange = (e) => {
    const value = e.target.value;
    setUniversitySearchValue(value);

    // If user empties the field, we also clear the ID
    if (!value) {
      setUniversityId(null);
    }

    // Show suggestions only if user typed something
    setShowSuggestions(value.length > 0);
  };

  // Filter the suggestions from mappedUniOptions
  const filteredUnis = mappedUniOptions?.filter((uni) =>
    uni.uni_name?.toLowerCase().includes(universitySearchValue.toLowerCase())
  );

  // On click of a suggestion, we set the text field and the ID
  const handleSuggestionSelect = (option) => {
    setUniversitySearchValue(option.uni_name);
    setUniversityId(option.id);
    setShowSuggestions(false);
  };

  const onSubmit = async (data) => {
    const isNew = !double_degree_id; // Check if this is a new prerequisite

    const payload = {
      id: isNew ? null : double_degree_id,
      application_form_id,
      university_id: universityId || "",
      semester_type: data.semester_type || "",
      description_de: data.description_de || "",
      description_en: data.description_en || "",
      //   university_certificate: data.university_certificate === "yes",
      //english_proficiency: data.english_proficiency === "yes",
      // transcript_of_records: data.transcript_of_records === "yes",
      // curriculum_vitae: data.curriculum_vitae === "yes",
      // motivation_letter_de: data.motivation_letter_de === "yes",
      // motivation_letter_en: data.motivation_letter_en === "yes",
      active: data.active === "yes",
    };
    console.log(payload, "payload");

    try {
      // Call the mutation
      await mutation.mutateAsync(payload);
    } catch (error) {
      console.error("Error", error);
      showToastError("Beim Speichern der Daten ist ein Fehler aufgetreten.");
    }
  };

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onClose();
    }, 500);
  };

  if (!open && !closing) return null;

  if (isError) {
    return <div>There was an error loading the requirements.</div>;
  }

  return (
    <div className="modal-overlay">
      <div className={`modal-content ${closing ? "closing" : ""}`}>
        <div className="modal-content-header">
          <h2>Informationen zum Double Degree mit bearbeiten</h2>
          <button className="close-button" onClick={handleClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="modal-body">
            <label>Universität:</label>
            <div style={{ position: "relative" }}>
              <input
                type="text"
                value={universitySearchValue}
                onChange={handleUniversityInputChange}
                onFocus={() => setShowSuggestions(!!universitySearchValue)}
                placeholder="Universität auswählen oder neu eingeben"
              />
              {showSuggestions && filteredUnis?.length > 0 && (
                <ul className="dropdown-list">
                  {filteredUnis.map((option) => (
                    <li
                      key={option.id}
                      onClick={() => handleSuggestionSelect(option)}
                      style={{ cursor: "pointer" }}
                    >
                      {option.uni_name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <label>In welchem Semester wird der Double Degree angeboten?</label>
            <select type="text" {...register("semester_type")}>
              <option value="" disabled hidden>
                Bitte Semester auswählen
              </option>
              {semesters?.map((semester) => (
                <option key={semester} value={semester}>
                  {semester}
                </option>
              ))}
            </select>
            <label>Universitätszertifikat abfragen:</label>
            <select {...register("university_certificate")}>
              <option value="" disabled hidden>
                Bitte auswählen
              </option>
              <option value="yes">Ja</option>
              <option value="no">Nein</option>
            </select>
            <label>Sprachnachweis (Englisch) abfragen:</label>
            <select {...register("english_proficiency")}>
              <option value="" disabled hidden>
                Bitte auswählen
              </option>
              <option value="yes">Ja</option>
              <option value="no">Nein</option>
            </select>

            <label>Leistungsnachweis (Englisch) abfragen:</label>
            <select {...register("transcript_of_records")}>
              <option value="" disabled hidden>
                Bitte auswählen
              </option>
              <option value="yes">Ja</option>
              <option value="no">Nein</option>
            </select>

            <label>Lebenslauf (Englisch) abfragen:</label>
            <select {...register("curriculum_vitae")}>
              <option value="" disabled hidden>
                Bitte auswählen
              </option>
              <option value="yes">Ja</option>
              <option value="no">Nein</option>
            </select>

            <label>Motivationsschreiben (Englisch) abfragen:</label>
            <select {...register("motivation_letter_en")}>
              <option value="" disabled hidden>
                Bitte auswählen
              </option>
              <option value="yes">Ja</option>
              <option value="no">Nein</option>
            </select>
            <label>Motivationsschreiben (Deutsch) abfragen:</label>
            <select {...register("motivation_letter_de")}>
              <option value="" disabled hidden>
                Bitte auswählen
              </option>
              <option value="yes">Ja</option>
              <option value="no">Nein</option>
            </select>

            <label>Beschreibungstext:</label>
            <CKEditor
              style={{ padding: "10px" }}
              editor={ClassicEditor}
              config={editorConfig}
              data={editDoubleDegreeReqResponse?.data.description_de || ""} // Initialize with the API value
              onChange={(event, editor) => {
                const data = editor.getData(); // Get the current content of the editor
                setValue("description_de", data); // Update the form state
              }}
              id="description_de"
            />

            <label>Beschreibungstext Englisch:</label>
            <CKEditor
              editor={ClassicEditor}
              config={editorConfig}
              data={editDoubleDegreeReqResponse?.data.description_en || ""}
              onChange={(event, editor) => {
                const data = editor.getData();
                setValue("description_en", data, { shouldValidate: true });
              }}
              id="description_en"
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
