import React, { useState, useEffect, useMemo } from "react";
import Header from "../AdminCommonComponents/Header";
import { useNavigate } from "react-router-dom";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import ButtonGroup from "./ButtonGroup";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getUploadedDocuments,
  editUploadedDocument,
} from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import { useToastError } from "../../../contexts/ToastErrorContext";
import LoadingAnimation from "../../User_Pages/LoadingAnimation/LoadingAnimation";
import ApplicantInfoBar from "./ApplicantInfoBar";

// Modal component for editing a document row
const EditDocumentModal = ({
  isOpen,
  initialData,
  onSave,
  onClose,
  dokument,
}) => {
  const [formData, setFormData] = useState(initialData || {});

  useEffect(() => {
    if (!initialData) return;
    let iso = "";
    if (initialData.upload_time) {
      const d = new Date(initialData.upload_time);
      if (!isNaN(d.getTime())) {
        iso = d.toISOString().slice(0, 16);
      }
    }
    setFormData({ ...initialData, upload_time: iso });
  }, [initialData]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updated = {
      ...formData,
      upload_time: formData.upload_time
        ? new Date(formData.upload_time).toISOString()
        : null,
    };
    onSave(updated);
  };

  return (
    <div className="overlay">
      <div
        className="confirmation-dialog"
        style={{
          width: "900px",
          height: "700px",
          padding: "20px",
          marginTop: "150px",
        }}
      >
        <div className="modal-content-header">
          <p
            style={{
              fontSize: "22px",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            {dokument}
          </p>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "15px",
              width: "660px",
            }}
          >
            <div
              style={{
                margin: "15px",
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >
              <b> Datei:</b>
              <input
                name="file_name"
                type="text"
                value={formData.file_name || ""}
                onChange={handleChange}
                className="dynamic-input-element"
              />
            </div>

            <div
              style={{
                margin: "15px",
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >
              <b> Kommentar:</b>
              <input
                name="comment"
                type="text"
                value={formData.comment || ""}
                onChange={handleChange}
                className="dynamic-input-element"
              />
            </div>
            <div
              style={{
                margin: "15px",
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >
              <b> Vorhandenes Dokument:</b>
              <select
                name="existing"
                value={formData.existing ? "true" : "false"}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    existing: e.target.value === "true",
                  }))
                }
                className="dynamic-input-element"
                style={{ width: "650px", height: "58px" }}
              >
                <option value="true">Ja</option>
                <option value="false">Nein</option>
              </select>
            </div>
          </div>
          <div
            style={{ display: "flex", justifyContent: "center", gap: "20px" }}
          >
            <button
              type="button"
              onClick={onClose}
              className="continue-btn"
              style={{
                backgroundColor: "white",
                border: "1px solid grey",
                color: "#333",
                width: "150px",
              }}
            >
              Abbrechen
            </button>
            <button
              type="submit"
              className="continue-btn"
              style={{
                backgroundColor: "#337ab7",
                color: "white",
                width: "150px",
              }}
            >
              Speichern
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const UploadedDocuments = () => {
  const { showToastError, showToastSuccess } = useToastError();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [decidingIds, setDecidingIds] = useState(new Set());
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [page, setPage] = useState(0);
  const application_id = localStorage.getItem("application_id");

  const [columns, setColumns] = useState({
    document: true,
    upload_time: true,
    file_name: true,
    comment: true,
    mandatory: true,
    decision: true,
    actions: true,
  });
  const germanLabels = {
    document: "Dokument",
    upload_time: "Hochgeladen am",
    file_name: "Datei",
    comment: "Kommentar",
    mandatory: "Pflicht",
    decision: "Akzeptiert",
    actions: "Aktionen",
  };

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isRequiredTable, setIsRequiredTable] = useState(false);

  const {
    data: docData = {
      application_documents: [],
      study_degree_documents: {},
      other_documents: [],
    },
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["adminUploadedDocs", application_id],
    queryFn: () => getUploadedDocuments(application_id),
    enabled: Boolean(application_id),
    select: (res) => res?.data || res,
  });

  const editMutation = useMutation({
    mutationFn: editUploadedDocument,
  });

  const toUiRow = (apiRow) => ({
    document: apiRow.title || "-",
    file_name_raw: apiRow.file ? apiRow.file.split("/").pop() : "",
    upload_time_raw: apiRow.uploaded_at || apiRow.upload_time || null,
    id: apiRow.id,
    document_id: apiRow.document_id,
    title: apiRow.title,
    existing: apiRow.existing === true,
    accepted: apiRow.accepted === true || apiRow.accepted === "true", // force boolean
    mandatory: apiRow.mandatory === true || apiRow.mandatory === "true",
    comment: apiRow.comment,
    file: apiRow.file,
    file_url: apiRow.file_url,
  });

  const toApiPayloadFromModal = (uiUpdated) => ({
    id: uiUpdated.id,
    document_id: uiUpdated.document_id,
    title: uiUpdated.document,
    existing: !!uiUpdated.existing,
    accepted: !!uiUpdated.accepted,
    comment: uiUpdated.comment || "",
  });

  const handleDecision = async (row, acceptedValue) => {
    const payload = {
      id: row.id,
      document_id: row.document_id,
      title: row.title || row.document || "",
      existing: !!row.existing,
      accepted: !!acceptedValue,
      comment: row.comment || "",
    };

    setDecidingIds((prev) => new Set(prev).add(row.id));

    const qk = ["adminUploadedDocs", application_id];
    const prevData = queryClient.getQueryData(qk);

    queryClient.setQueryData(qk, (old) => {
      if (!old) return old;
      const newData = { ...old };

      const updateList = (list) =>
        list?.map((item) =>
          item.id === row.id ? { ...item, accepted: !!acceptedValue } : item,
        );

      if (newData.application_documents)
        newData.application_documents = updateList(
          newData.application_documents,
        );
      if (newData.other_documents)
        newData.other_documents = updateList(newData.other_documents);
      if (newData.study_degree_documents) {
        Object.keys(newData.study_degree_documents).forEach((degree) => {
          newData.study_degree_documents[degree] = updateList(
            newData.study_degree_documents[degree],
          );
        });
      }
      return newData;
    });

    try {
      await editMutation.mutateAsync(payload);
      console.log("payload", payload);
      queryClient.invalidateQueries({ queryKey: qk, refetchType: "active" });
      showToastSuccess("Akzeptierung gespeichert");
    } catch (err) {
      queryClient.setQueryData(qk, prevData);
      showToastError(err?.message || "Fehler beim Speichern");
    } finally {
      setDecidingIds((prev) => {
        const next = new Set(prev);
        next.delete(row.id);
        return next;
      });
    }
  };
  const handleBack = () => {
    navigate("/faculty/Bewerbungsverwaltung");
  };

  const handleEditClick = (row, required = false) => {
    const modalData = {
      ...row,
      document: row.document || row.title || "",
      file_name: row.file_name_raw || "",
      upload_time: row.upload_time_raw || null,
      comment:
        typeof row.comment === "string"
          ? row.comment
          : row.comment?.props?.children || "",
      existing: row.existing,
    };
    setSelectedRow(modalData);
    setIsRequiredTable(required);
    setModalOpen(true);
  };

  const handleSave = async (uiUpdated) => {
    try {
      const payload = toApiPayloadFromModal(uiUpdated);
      await editMutation.mutateAsync(payload);
      await queryClient.invalidateQueries([
        "adminUploadedDocs",
        application_id,
      ]);
      setModalOpen(false);
      showToastSuccess("Document updated");
    } catch (err) {
      console.error("handleSave error:", err);
      showToastError(err?.message || "Failed to update document");
    }
  };

  const BASE_MEDIA_URL =
    "https://masterbewerberportal.wiwi.uni-goettingen.de/media";
  const handlePreviewClick = (row) => {
    try {
      const fileUrl =
        row.file_url || (row.file ? `${BASE_MEDIA_URL}/${row.file}` : null);
      if (!fileUrl) throw new Error("No file available for preview");

      window.open(fileUrl, "_blank");
    } catch (err) {
      console.error("handlePreviewClick error:", err);
      showToastError(err?.message || "Preview not available");
    }
  };

  const mapDocToUiRow = (apiRow) => {
    const baseRow = toUiRow(apiRow);

    const displayRow = {
      ...baseRow,
      document: apiRow.document_name || baseRow.document,
      file_name: (
        <span style={{ fontSize: "22px", wordBreak: "break-all" }}>
          {baseRow.file_name_raw}
        </span>
      ),
      comment: (
        <div style={{ maxWidth: "250px", fontSize: "22px", color: "#555" }}>
          {baseRow.comment || "—"}
        </div>
      ),
      mandatory: baseRow.mandatory ? "Ja" : "Nein",
      upload_time: baseRow.existing
        ? ""
        : baseRow.upload_time_raw
          ? new Date(baseRow.upload_time_raw).toLocaleString()
          : "-",
      decision: (
        <input
          type="checkbox"
          checked={!!baseRow.accepted}
          disabled={decidingIds.has(baseRow.id)}
          style={{ width: "22px", height: "22px", cursor: "pointer" }}
          onChange={() => handleDecision(baseRow, !baseRow.accepted)}
        />
      ),
    };

    displayRow.actions = (
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button
          onClick={() => handleEditClick(displayRow, false)}
          className="course-manage-btn"
          style={{ backgroundColor: "#337AB7", border: "none", color: "#fff" }}
          title="Bearbeiten"
        >
          <i className="fas fa-pencil-alt fa-lg" />
        </button>
        {!baseRow.existing && (
          <button
            onClick={() => handlePreviewClick(baseRow)}
            className="course-manage-btn"
            style={{
              backgroundColor: "#5bc0de",
              border: "none",
              color: "#fff",
            }}
            title="Vorschau"
          >
            <i className="fas fa-eye fa-lg" />
          </button>
        )}
      </div>
    );

    return displayRow;
  };

  const processedData = useMemo(() => {
    console.log(docData, "docData");
    const filterBySearch = (doc) =>
      (doc.document_name || doc.title || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    return {
      appDocs: (docData.application_documents || [])
        .filter(filterBySearch)
        .map(mapDocToUiRow),
      studyDocs: Object.entries(docData.study_degree_documents || {}).reduce(
        (acc, [degree, docs]) => {
          const filtered = docs.filter(filterBySearch).map(mapDocToUiRow);
          if (filtered.length > 0) acc[degree] = filtered;
          return acc;
        },
        {},
      ),
      otherDocs: (docData.other_documents || [])
        .filter(filterBySearch)
        .map(mapDocToUiRow),
    };
  }, [docData, search, decidingIds]);

  if (isLoading)
    return (
      <div>
        <LoadingAnimation />
      </div>
    );
  if (isError)
    return (
      <p style={{ color: "red" }}>
        {error?.message || "Failed to load documents"}
      </p>
    );

  return (
    <div>
      <Header
        headerDescription=""
        buttons={[
          {
            text: "Zur Bewerbungsübersicht",
            onClick: handleBack,
            type: "button",
            bgColor: "#337AB7",
            style: { width: "290px" },
          },
        ]}
      ></Header>

      <ApplicantInfoBar />

      <div style={{ maxWidth: "1500px", margin: "0 auto" }}>
        <h2
          style={{
            textAlign: "center",
            color: "#31708f",
            fontWeight: "bold",
            margin: "50px 0",
          }}
        >
          Hochgeladene Dokumente zur Überprüfung
        </h2>

        {processedData.appDocs.length > 0 && (
          <div style={{ marginBottom: "200px", marginTop: "150px" }}>
            <h3
              style={{
                color: "#333",
                borderBottom: "2px solid #337ab7",
                paddingBottom: "30px",
                width: "100%",
              }}
            >
              Allgemeine Unterlagen
            </h3>
            <DynamicTable
              columns={Object.entries(columns)
                .filter(([, v]) => v)
                .map(([field]) => ({
                  label: germanLabels[field] || field,
                  field,
                }))}
              rows={processedData.appDocs}
              tableWidth="2000px"
              sortable
            />
          </div>
        )}

        {/* 2. Study Degree Documents (Iterate over object keys) */}
        {Object.entries(processedData.studyDocs).map(([degreeName, rows]) => (
          <div key={degreeName} style={{ marginBottom: "200px" }}>
            <h3
              style={{
                color: "#333",
                borderBottom: "2px solid #337ab7",
                paddingBottom: "30px",
                width: "100%",
              }}
            >
              Studienabschluss:{" "}
              <span style={{ color: "#31708f" }}>{degreeName}</span>
            </h3>
            <DynamicTable
              columns={Object.entries(columns)
                .filter(([, v]) => v)
                .map(([field]) => ({
                  label: germanLabels[field] || field,
                  field,
                }))}
              rows={rows}
              tableWidth="2000px"
              sortable
            />
          </div>
        ))}

        {/* 3. Other Documents */}
        {processedData.otherDocs.length > 0 && (
          <div style={{ marginBottom: "60px" }}>
            <h3
              style={{
                color: "#333",
                borderBottom: "2px solid #337ab7",
                paddingBottom: "30px",
                width: "100%",
              }}
            >
              Sonstige Dokumente
            </h3>
            <DynamicTable
              columns={Object.entries(columns)
                .filter(([, v]) => v)
                .map(([field]) => ({
                  label: germanLabels[field] || field,
                  field,
                }))}
              rows={processedData.otherDocs}
              tableWidth="2000px"
              sortable
            />
          </div>
        )}
      </div>

      <div style={{ height: "200px" }} />
      {/* Edit Modal */}
      <EditDocumentModal
        isOpen={modalOpen}
        initialData={selectedRow}
        onSave={handleSave}
        onClose={() => setModalOpen(false)}
        dokument={
          selectedRow?.document || selectedRow?.title || "Dokument bearbeiten"
        }
      />
    </div>
  );
};

export default UploadedDocuments;
