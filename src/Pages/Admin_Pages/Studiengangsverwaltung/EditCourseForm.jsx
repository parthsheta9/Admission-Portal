import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import "./EditCourseForm.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { format, parseISO } from "date-fns";
import "../Admin_Pages.css";
import { useQuery } from "@tanstack/react-query";
import { getApplicationFormData } from "../../../Apis/Admin_APIs/StudiengangsVerwaltug_APIs";
import { useToastError } from "../../../contexts/ToastErrorContext";
import { useStudiengangVerwaltungData } from "../../../contexts/StudiengangVerwaltungContext";

const EditCourseForm = ({
  open,
  onClose,
  selectedCourse,
  onSave,
  semesters,
  semestersData,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const [closing, setClosing] = useState(false);
  const { showToastError, showToastSuccess } = useToastError();

  const application_form_id = selectedCourse?.selectedForm?.id;

  const {
    data: applicationFormDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["applicationFormData", application_form_id],
    queryFn: () => getApplicationFormData(application_form_id),
    enabled: Boolean(application_form_id),
  });

  useEffect(() => {
    if (selectedCourse && selectedCourse.selectedForm) {
      console.log("Selected Course in EditCourseForm:", selectedCourse);

      const toLocalDateTime = (utcDate) => {
        if (!utcDate) return ""; // Handle null or undefined dates
        return format(new Date(utcDate), "yyyy-MM-dd'T'HH:mm");
      };

      setValue("name_de", selectedCourse.name_de || "");

      // Set fields from the selected application form
      const form = selectedCourse.selectedForm;
      setValue("application_start", toLocalDateTime(form.application_start));
      setValue("application_end", toLocalDateTime(form.application_end));

      if (applicationFormDataResponse?.data) {
        const fetchedApplicationFormData = applicationFormDataResponse.data;

        console.log(fetchedApplicationFormData, "fetchedApplicationFormData");
        {
          /* setValue(
         "language_proficiency",
         selectedCourse.language_proficiency || ""
       );*/
        }
        setValue(
          "study_abroad",
          fetchedApplicationFormData.study_abroad ? "Yes" : "No"
        );
        console.log(fetchedApplicationFormData.study_abroad);
        setValue(
          "training",
          fetchedApplicationFormData.training ? "Yes" : "No"
        );
        setValue(
          "internship",
          fetchedApplicationFormData.internship ? "Yes" : "No"
        );
        setValue(
          "work_experience",
          fetchedApplicationFormData.work_experience ? "Yes" : "No"
        );
        setValue("semester_id", fetchedApplicationFormData.semester_id || "");
        setValue(
          "volunteering_and_leisure",
          fetchedApplicationFormData.volunteering_and_leisure ? "Yes" : "No"
        );
        const {
          german_proficiency,
          english_proficiency,
          german_or_english_proficiency,
        } = fetchedApplicationFormData;

        let languageProficiency = selectedCourse.language_proficiency || "";
        if (german_or_english_proficiency) {
          languageProficiency = "Deutsch oder Englisch (Pflicht)";
        } else if (german_proficiency && english_proficiency) {
          languageProficiency = "Deutsch und Englisch (Pflicht)";
        } else if (german_proficiency) {
          languageProficiency = "Deutsch (Pflicht)";
        } else if (english_proficiency) {
          languageProficiency = "Englisch (Pflicht)";
        }
        if (languageProficiency) {
          setValue("language_proficiency", languageProficiency);
        }
      }
    } else {
      reset(); // Reset form if no selectedCourse or selectedForm
    }
  }, [selectedCourse, setValue, reset, applicationFormDataResponse]);

  const onSubmit = (data) => {
    const toUTC = (dateTime) => {
      const localDate = new Date(dateTime);
      return localDate.toISOString(); // Convert to UTC
    };

    const requiredFields = [
      {
        field: "language_proficiency",
        message: "Bitte wählen Sie einen Sprachnachweis aus.",
      },

      {
        field: "study_abroad",
        message:
          "Bitte auswählen, ob ein Auslandsstudium abgefragt werden soll.",
      },
      {
        field: "internship",
        message: "Bitte auswählen, ob Praktika abgefragt werden sollen.",
      },
      {
        field: "work_experience",
        message:
          "Bitte auswählen, ob Berufserfahrungen abgefragt werden sollen.",
      },

      {
        field: "training",
        message: "Bitte auswählen, ob Training abgefragt werden soll.",
      },
    ];

    for (const { field, message } of requiredFields) {
      if (!data[field] || data[field].trim() === "") {
        showToastError(message);
        return;
      }
    }

    const startTime = new Date(data.application_start);
    const endTime = new Date(data.application_end);
    if (startTime > endTime) {
      showToastError(
        "Bewerbungsstart darf nicht nach dem Bewerbungsende liegen."
      );
      return; // Prevent submission
    }

    // Helper function to convert "Yes"/"No" to boolean
    const convertYesNoToBool = (value) => value === "Yes";

    const updatedCourse = {
      id: selectedCourse.selectedForm.id, // application form id
      semester_id: data.semester_id,
      program_id: selectedCourse.id, // course id
      application_start: toUTC(data.application_start),
      application_end: toUTC(data.application_end),
      language_proficiency: data.language_proficiency || "",
      study_abroad: convertYesNoToBool(data.study_abroad),
      internship: convertYesNoToBool(data.internship),
      work_experience: convertYesNoToBool(data.work_experience),
      training: convertYesNoToBool(data.training),
    };

    console.log("Final payload:", updatedCourse);
    onSave(updatedCourse);
  };

  const handleClose = () => {
    setClosing(true); // Trigger closing animation
    setTimeout(() => {
      setClosing(false);
      onClose(); // Call the onClose prop after animation ends
    }, 500); // Match the duration of the fade-out animation
  };

  if (!open && !closing) return null;
  if (isLoading) {
  }

  if (isError) {
    return <div>There is an Error</div>;
  }

  return (
    <div className="modal-overlay">
      <div className={`modal-content ${closing ? "closing" : ""}`}>
        <div className="modal-content-header">
          {/* Display the course's German name */}
          <h2> {selectedCourse?.name_de || "Course"} bearbeiten</h2>

          <button className="close-button" onClick={handleClose}>
            ×
          </button>
        </div>
        <div style={{ padding: "20px" }}>
          <p>
            Bitte bearbeiten Sie alle Felder um die Planung erfolgreich
            durchzuführen.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="modal-body">
            <label>Zum Semester:</label>

            <select type="text" {...register("semester_id")}>
              <option value="" disabled hidden>
                Bitte Semester auswählen
              </option>
              {semestersData?.data?.map((semester) => (
                <option key={semester.id} value={semester.id}>
                  {semester.description_de}
                </option>
              ))}
            </select>
            <label>Sprachnachweis:</label>
            <select type="text" {...register("language_proficiency")}>
              <option value="" disabled hidden>
                Bitte geforderte Sprachnachweise auswählen
              </option>
              <option>Deutsch (Pflicht)</option>
              <option>Englisch (Pflicht)</option>
              <option>Deutsch und Englisch (Pflicht)</option>
              <option>Deutsch oder Englisch (Pflicht)</option>
            </select>

            <label>Auslandsstudium abfragen:</label>
            <select {...register("study_abroad")}>
              <option value="" disabled hidden>
                Bitte auswählen
              </option>
              <option value="Yes">Ja</option>
              <option value="No">Nein</option>
            </select>
            <label>Praktika abfragen:</label>
            <select {...register("internship")}>
              <option value="" disabled hidden>
                Bitte auswählen
              </option>
              <option value="Yes">Ja</option>
              <option value="No">Nein</option>
            </select>

            <label>Berufserfahrungen abfragen:</label>
            <select {...register("work_experience")}>
              <option value="" disabled hidden>
                Bitte auswählen
              </option>
              <option value="Yes">Ja</option>
              <option value="No">Nein</option>
            </select>

            <label> Berufliche Ausbildung abfragen:</label>
            <select {...register("training")}>
              <option value="" disabled hidden>
                Bitte auswählen
              </option>
              <option value="Yes">Ja</option>
              <option value="No">Nein</option>
            </select>

            <label>Bewerbungsstart:</label>
            <input
              type="datetime-local"
              step="1"
              {...register("application_start")}
            />
            <label>Bewerbungsende:</label>
            <input
              type="datetime-local"
              step="1"
              {...register("application_end")}
            />
          </div>

          <div className="EditCourseButton">
            <button
              className="dynamic-input-btn"
              type="button"
              onClick={() => reset()}
              style={{ background: "#D9534F" }}
            >
              Zurücksetzen
            </button>
            <button
              type="submit"
              className="dynamic-input-btn"
              style={{ background: "#337AB7" }}
            >
              Speichern
            </button>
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
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditCourseForm;
