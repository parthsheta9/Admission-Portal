import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import {
  getEditDocRequirementData,
  editDocRequirements,
  getDocList,
} from "../../../Apis/Admin_APIs/StudiengangsVerwaltug_APIs";
import LoadingAnimation from "../../User_Pages/LoadingAnimation/LoadingAnimation";
import { useToastError } from "../../../contexts/ToastErrorContext";

const EditDocRequirements = ({
  open,
  onClose,
  selectedDoc,
  onSave,
  application_form_id,
  relevant_document_id,
}) => {
  const { register, handleSubmit, setValue, reset } = useForm();
  const { showToastSuccess, showToastError } = useToastError();

  const [closing, setClosing] = useState(false);
  const [docOptions, setDocOptions] = useState([]);

  const queryClient = useQueryClient();

  const { data: getDocListData } = useQuery({
    queryKey: ["getDocList"],
    queryFn: () => getDocList(),
  });

  const {
    data: editDocRequirementResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["editDocRequirement", relevant_document_id],
    queryFn: () => getEditDocRequirementData(relevant_document_id),
    enabled: Boolean(relevant_document_id),
  });

  useEffect(() => {
    if (editDocRequirementResponse?.data) {
      console.log(
        editDocRequirementResponse?.data,
        "editDocRequirementResponse"
      );
      setValue("name_de", editDocRequirementResponse?.data.name_de || "");
      setValue("name_en", editDocRequirementResponse?.data.name_en || "");
      setValue(
        "description_de",
        editDocRequirementResponse?.data.description_de || ""
      );
      setValue(
        "description_en",
        editDocRequirementResponse?.data.description_en || ""
      );
      setValue("type", editDocRequirementResponse?.data.id || "");
      setValue(
        "mandatory",
        editDocRequirementResponse?.data.mandatory ? "yes" : "no"
      );
    } else {
      reset();
    }
  }, [editDocRequirementResponse?.data, setValue, reset]);

  useEffect(() => {
    if (getDocListData?.data) {
      setDocOptions(
        getDocListData.data.map((doc) => ({
          value: doc.id,
          label: doc.name_de,
        }))
      );
    }
  }, [getDocListData]);

  const mutation = useMutation({
    mutationFn: editDocRequirements,
    onSuccess: (data) => {
      showToastSuccess("Dokumentanforderung erfolgreich aktualisiert");
      onSave(data);
      onClose();
    },
    onError: (error) => {
      console.error("Error updating requirement:", error);
    },
  });

  const onSubmit = (data) => {
    const payload = {
      id: editDocRequirementResponse?.data?.id,
      document_id: data.type,
      application_form_id,
      name_de: data.name_de || "",
      name_en: data.name_en || "",
      description_de: data.description_de || "",
      description_en: data.description_en || "",
      mandatory: data.mandatory === "yes",
    };
    console.log(payload, "payload");
    mutation.mutate(payload, {
      onSuccess: () => {
        queryClient.invalidateQueries([
          "documentRequirements",
          application_form_id,
        ]);
        onSave(data);
        onClose();
      },
    });
    console.log(payload, "payload");

    onSave(data);
    onClose();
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
    <LoadingAnimation />;
  }

  return (
    <div className="modal-overlay">
      <div className={`modal-content ${closing ? "closing" : ""}`}>
        <div className="modal-content-header">
          <h2>Dokument bearbeiten</h2>
          <button className="close-button" onClick={handleClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="modal-body">
            <label>Name des Dokuments:</label>
            <input type="text" {...register("name_de")} />

            <label>Name des Dokuments (Englisch):</label>
            <input type="text" {...register("name_en")} />

            <label>Mandatory:</label>
            <select {...register("mandatory")}>
              <option value="" disabled hidden>
                Bitte auswählen
              </option>
              <option value="yes">Ja</option>
              <option value="no">Nein</option>
            </select>

            <label>Art des Dokuments:</label>
            <select {...register("type")}>
              <option value="" disabled hidden>
                Bitte auswählen
              </option>
              {docOptions.map((doc) => (
                <option key={doc.value} value={doc.value}>
                  {doc.label}
                </option>
              ))}
            </select>

            <label>Beschreibungstext: (Deutsch):</label>
            <textarea
              style={{ height: "150px" }}
              {...register("description_de")}
              placeholder="Hier kann beliebiger Text eingefügt werden, der als Beschreibung für die Voraussetzung dient."
            />

            <label>Beschreibungstext: (Englisch):</label>
            <textarea
              style={{ height: "150px" }}
              {...register("description_en")}
              placeholder="Hier kann beliebiger Text eingefügt werden, der als Beschreibung für die Voraussetzung dient."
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
              >
                Speichern
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
export default EditDocRequirements;
