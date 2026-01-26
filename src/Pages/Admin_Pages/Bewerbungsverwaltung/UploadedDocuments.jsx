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

// Modal component for editing a document row
const EditDocumentModal = ({ isOpen, initialData, onSave, onClose }) => {
  const [formData, setFormData] = useState(initialData || {});

  useEffect(() => {
    if (initialData) {
      const iso = initialData.upload_time
        ? new Date(initialData.upload_time).toISOString().slice(0, 16)
        : "";
      setFormData({ ...initialData, upload_time: iso });
    }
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
            Dokument Bearbeiten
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
              <b> Dokument Name:</b>
              <input
                name="document"
                type="text"
                value={formData.document || ""}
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
    decision: true,
    actions: true,
  });
  const germanLabels = {
    document: "Dokument",
    upload_time: "Hochgeladen am",
    file_name: "Datei",
    comment: "Kommentar",
    decision: "Entscheidung",
    actions: "Aktionen",
  };

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isRequiredTable, setIsRequiredTable] = useState(false);

  const {
    data: uploadedDocs = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["adminUploadedDocs", application_id],
    queryFn: () => getUploadedDocuments(application_id),
    enabled: Boolean(application_id),
    select: (res) =>
      Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res?.documents)
            ? res.documents
            : Array.isArray(res?.data?.documents)
              ? res.data.documents
              : Array.isArray(res?.data?.data)
                ? res.data.data
                : [], // final fallback
  });

  const editMutation = useMutation({
    mutationFn: editUploadedDocument,
  });

  const toUiRow = (apiRow) => ({
    document: apiRow.title || "(ohne Titel)",
    file_name: apiRow.file || "—",
    upload_time: apiRow.uploaded_at || apiRow.upload_time || null,
    id: apiRow.id,
    document_id: apiRow.document_id,
    title: apiRow.title,
    existing: apiRow.existing === true,
    accepted: apiRow.accepted === true || apiRow.accepted === "true", // force boolean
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

    setDecidingIds((prev) => {
      const next = new Set(prev);
      next.add(row.id);
      return next;
    });

    const qk = ["adminUploadedDocs", application_id];
    const prevData = queryClient.getQueryData(qk);
    queryClient.setQueryData(qk, (old) => {
      if (!old) return old;
      const list = Array.isArray(old)
        ? old
        : Array.isArray(old?.data)
          ? old.data
          : Array.isArray(old?.documents)
            ? old.documents
            : Array.isArray(old?.data?.documents)
              ? old.data.documents
              : Array.isArray(old?.data?.data)
                ? old.data.data
                : old;

      if (!Array.isArray(list)) return old;

      const updatedList = list.map((item) =>
        item.id === row.id ? { ...item, accepted: !!acceptedValue } : item,
      );

      if (Array.isArray(old)) return updatedList;
      if (old?.data?.documents)
        return { ...old, data: { ...old.data, documents: updatedList } };
      if (old?.data?.data)
        return { ...old, data: { ...old.data, data: updatedList } };
      if (old?.documents) return { ...old, documents: updatedList };
      if (old?.data) return { ...old, data: updatedList };
      return updatedList;
    });

    try {
      await editMutation.mutateAsync(payload);

      queryClient.invalidateQueries({ queryKey: qk, refetchType: "active" });
      showToastSuccess("Decision saved");
    } catch (err) {
      queryClient.setQueryData(["adminUploadedDocs", application_id], prevData);
      console.error("handleDecision error:", err);
      showToastError(err?.message || "Failed to save decision");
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
      upload_time: row.upload_time || "",
      comment: row.comment || "",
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
  const uploadedDocsRows = useMemo(() => {
    if (!uploadedDocs.length) return [];
    console.log(uploadedDocs);
    uploadedDocs.map((doc) => {
      console.log(doc);
    });
    return uploadedDocs
      .map(toUiRow)
      .filter((r) =>
        (r.document || "").toLowerCase().includes(search.toLowerCase()),
      )
      .map((row) => ({
        document: row.document,
        file_name: (
          <span
            style={{ fontSize: "16px", color: "#666", wordBreak: "break-all" }}
          >
            {row.file_name}
          </span>
        ),
        comment: (
          <div style={{ maxWidth: "250px", fontSize: "16px", color: "#555" }}>
            {row.comment || "—"}
          </div>
        ),
        existing: row.existing,
        upload_time: row.upload_time
          ? new Date(row.upload_time).toLocaleString()
          : "-",
        decision: (
          <input
            type="checkbox"
            checked={!!row.accepted}
            disabled={decidingIds.has(row.id)}
            style={{ width: "22px", height: "22px", cursor: "pointer" }}
            onChange={() => handleDecision(row, !row.accepted)}
          />
        ),

        actions: (
          <div
            style={{ display: "flex", gap: "10px", justifyContent: "center" }}
          >
            <button
              onClick={() => handleEditClick(row, false)}
              className="course-manage-btn"
              style={{
                backgroundColor: "#337AB7",
                border: "none",
                color: "#fff",
              }}
              title="Bearbeiten"
            >
              <i className="fas fa-pencil-alt fa-lg" />
            </button>

            {!row.existing && (
              <button
                onClick={() => handlePreviewClick(row)}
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
        ),
      }));
  }, [uploadedDocs, search, decidingIds]);

  const buildRows = (rows, required = false) =>
    rows
      .filter((r) => r.document.toLowerCase().includes(search.toLowerCase()))
      .map(
        (row) =>
          [row] && {
            document: row.document,
            upload_time: new Date(row.upload_time).toLocaleString(),
            decision: (
              <ButtonGroup type="decision" document={row.document} disabled />
            ),
            edit: (
              <button
                onClick={() => handleEditClick(row, required)}
                className="course-manage-btn btn-warning"
                style={{
                  backgroundColor: "#337AB7",
                  border: "none",
                  color: "#fff",
                }}
              >
                <i className="fas fa-pencil-alt fa-lg" />
              </button>
            ),
            preview: (
              <button
                onClick={() => handlePreviewClick(row)}
                className="course-manage-btn btn-info"
                style={{
                  backgroundColor: "#5bc0de",
                  border: "none",
                  color: "#fff",
                }}
              >
                <i className="fas fa-eye fa-lg" />
              </button>
            ),
          },
      );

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
        headerDescription="Anzeige der hochgeladenen Dokumente von"
        buttons={[
          {
            text: "Zurück zur Bewerberansicht",
            onClick: handleBack,
            type: "button",
            bgColor: "#337AB7",
            style: { width: "290px" },
          },
        ]}
      ></Header>

      <div style={{ maxWidth: "1250px", margin: "0 auto" }}>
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

        <DynamicTable
          columns={Object.entries(columns)
            .filter(([, v]) => v)
            .map(([field]) => ({
              label: germanLabels[field] || field,
              field,
            }))}
          rows={uploadedDocsRows}
          tableWidth="1800px"
          page={page}
          sortable
        />
      </div>

      <div style={{ height: "200px" }} />
      {/* Edit Modal */}
      <EditDocumentModal
        isOpen={modalOpen}
        initialData={selectedRow}
        onSave={handleSave}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
};

export default UploadedDocuments;
