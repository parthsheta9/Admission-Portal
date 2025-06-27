import React, { useState, useEffect } from "react";
import Header from "../AdminCommonComponents/Header";
import { useNavigate } from "react-router-dom";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import ButtonGroup from "./ButtonGroup";

// Modal component for editing a document row
const EditDocumentModal = ({ isOpen, initialData, onSave, onClose }) => {
  const [formData, setFormData] = useState(initialData || {});

  useEffect(() => {
    if (initialData) {
      const dtLocal = new Date(initialData.upload_time)
        .toISOString()
        .slice(0, 16);
      setFormData({ ...initialData, upload_time: dtLocal });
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
      upload_time: new Date(formData.upload_time).toISOString(),
    };
    onSave(updated);
  };

  return (
    <div className="overlay">
      <div
        className="confirmation-dialog"
        style={{
          width: "900px",
          height: "530px",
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
        <h3 style={{ textAlign: "center", marginBottom: "20px" }}></h3>

        <form onSubmit={handleSubmit}>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "15px" }}
          >
            <div
              style={{
                margin: "15px",
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >
              <b> Document Name:</b>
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
              <b> Upload Time::</b>
              <input
                name="upload_time"
                type="datetime-local"
                value={formData.upload_time || ""}
                onChange={handleChange}
                className="dynamic-input-element"
              />
            </div>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
            }}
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
              Abrrechen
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
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [page, setPage] = useState(0);

  const [pendingDocs, setPendingDocs] = useState([
    { document: "Motivation", upload_time: "2022-11-21T09:36:00Z" },
    { document: "CV", upload_time: "2024-10-22T06:45:00Z" },
    { document: "Transcript", upload_time: "2024-06-02T19:36:00Z" },
  ]);
  const [requiredDocs, setRequiredDocs] = useState([
    {
      document: "Degree Completion Certificate",
      upload_time: "2022-11-21T09:36:00Z",
    },
    { document: "Module descriptions", upload_time: "2024-10-22T06:45:00Z" },
    { document: "Training Certificate", upload_time: "2024-06-02T19:36:00Z" },
  ]);

  const [columns, setColumns] = useState({
    document: true,
    upload_time: true,
    decision: true,
    edit: true,
    preview: true,
  });
  const [columnsReq, setColumnsReq] = useState({
    document: true,
    upload_time: true,
    decision: true,
    edit: true,
    preview: true,
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [isRequiredTable, setIsRequiredTable] = useState(false);

  const handleEditClick = (row, required = false) => {
    setSelectedRow(row);
    setIsRequiredTable(required);
    setModalOpen(true);
  };

  const handleSave = (updated) => {
    const list = isRequiredTable ? requiredDocs : pendingDocs;
    const setList = isRequiredTable ? setRequiredDocs : setPendingDocs;
    setList(
      list.map((r) =>
        r === selectedRow
          ? { document: updated.document, upload_time: updated.upload_time }
          : r
      )
    );
    setModalOpen(false);
  };

  const handlePreviewClick = (row) => {
    console.log("Previewing", row.document);
    // implement actual preview logic
  };

  const buildRows = (rows, required = false) =>
    rows
      .filter((r) => r.document.toLowerCase().includes(search.toLowerCase()))
      .map((row) => ({
        document: row.document,
        upload_time: new Date(row.upload_time).toLocaleString(),
        decision: <ButtonGroup type="decision" document={row.document} />,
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
      }));

  const toggleColumn = (key, required = false) => {
    if (required) setColumnsReq((prev) => ({ ...prev, [key]: !prev[key] }));
    else setColumns((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div>
      <Header headerDescription="Viewing the uploaded documents by Lennard Wigbers" />

      {/* Pending Review */}
      <div style={{ maxWidth: "1250px", margin: "0 auto" }}>
        <h2
          style={{
            textAlign: "center",
            color: "#31708f",
            fontWeight: "bold",
            margin: "50px 0",
          }}
        >
          Documents pending review
        </h2>
        {/*    <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="dynamic-input-element"
            style={{ width: "300px" }}
          />
          <button
            className="course-manage-btn course-manage-btn-primary"
            style={{ width: "50px" }}
          >
            <i className="fas fa-search fa-lg" />
          </button>
          <div style={{ position: "relative" }}>
            <button
              onClick={() => setShowDropdown((prev) => !prev)}
              className="btn btn-secondary dropdown-toggle"
              style={{ width: "45px" }}
            >
              <i className="fas fa-caret-down fa-lg" />
            </button>
            {showDropdown && (
              <ul
                className="dropdown-menu"
                style={{ padding: "10px", width: "200px" }}
              >
                {Object.keys(columns).map((key) => (
                  <label
                    key={key}
                    style={{ display: "block", margin: "5px 0" }}
                  >
                    <input
                      type="checkbox"
                      checked={columns[key]}
                      onChange={() => toggleColumn(key)}
                      style={{ marginRight: "8px" }}
                    />
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </label>
                ))}
              </ul>
            )}
          </div>
        </div>*/}
        <DynamicTable
          columns={Object.entries(columns)
            .filter(([, v]) => v)
            .map(([field]) => ({
              label: field.charAt(0).toUpperCase() + field.slice(1),
              field,
            }))}
          rows={buildRows(pendingDocs, false)}
          tableWidth="1500px"
          page={page}
          sortable
        />
      </div>

      {/* Required Documents */}
      <div
        style={{
          maxWidth: "1250px",
          margin: "50px auto",
          marginBottom: "300px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#31708f",
            fontWeight: "bold",
            marginBottom: "20px",
          }}
        >
          Documents required depending on the application
        </h2>
        {/* <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="dynamic-input-element"
            style={{ width: "300px" }}
          />
          <button
            className="course-manage-btn course-manage-btn-primary"
            style={{ width: "50px" }}
          >
            <i className="fas fa-search fa-lg" />
          </button>
          <div style={{ position: "relative" }}>
            <button
              onClick={() => setShowDropdown((prev) => !prev)}
              className="btn btn-secondary dropdown-toggle"
              style={{ width: "45px" }}
            >
              <i className="fas fa-caret-down fa-lg" />
            </button>
            {showDropdown && (
              <ul
                className="dropdown-menu"
                style={{ padding: "10px", width: "200px" }}
              >
                {Object.keys(columnsReq).map((key) => (
                  <label
                    key={key}
                    style={{ display: "block", margin: "5px 0" }}
                  >
                    <input
                      type="checkbox"
                      checked={columnsReq[key]}
                      onChange={() => toggleColumn(key, true)}
                      style={{ marginRight: "8px" }}
                    />
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </label>
                ))}
              </ul>
            )}
          </div>
        </div>*/}

        <DynamicTable
          columns={Object.entries(columnsReq)
            .filter(([, v]) => v)
            .map(([field]) => ({
              label: field.charAt(0).toUpperCase() + field.slice(1),
              field,
            }))}
          rows={buildRows(requiredDocs, true)}
          tableWidth="1500px"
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
