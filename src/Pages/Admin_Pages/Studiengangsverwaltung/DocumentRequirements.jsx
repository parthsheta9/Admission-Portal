import React, { useState } from "react";
import Header from "../AdminCommonComponents/Header";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import EditDocRequirements from "./EditDocRequirements";

const DocumentRequirements = ({ courseId, onSave }) => {
  const columns = [
    {
      field: "name_de",
      label: "List of documents required for admission",
      align: "center",
    },
    {
      field: "type",
      label: "Type",
      align: "center",
    },
    {
      field: "functions",
      label: "Functions",
      align: "center",
    },
  ];

  const [rows, setRows] = useState([
    {
      id: 1,
      name_de: "CV",
      type: "ACB",
    },
    {
      id: 2,
      name_de: "Transcript",
      type: "ACB",
    },
    {
      id: 3,
      name_de: "Certificate",
      type: "vvv",
    },
  ]);

  const [editDocsForm, setEditDocForm] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [newDocument, setNewDocument] = useState("");

  const handleEditClick = (doc) => {
    setSelectedDoc(doc);
    setEditDocForm(true);
  };
  const handleAddDocument = () => {
    if (!newDocument.trim()) {
      return;
    }

    const newDoc = {
      id: Date.now(),
      name_de: newDocument,
      type: "N/A",
    };

    console.log(`Added Document: ${newDocument}`);
    setRows((prevRows) => [...prevRows, newDoc]);
    setSelectedDoc(newDoc);
    setEditDocForm(true);
    setNewDocument("");
  };

  const handleCloseForm = () => {
    setEditDocForm(false);
  };

  const handleSaveFormData = (updatedDoc) => {
    const updatedRows = rows.map((row) =>
      row.id === selectedDoc.id ? { ...row, ...updatedDoc } : row
    );
    setRows(updatedRows);

    if (onSave) {
      onSave(courseId, updatedRows);
    }

    setEditDocForm(false);
  };

  const handleDelete = (id) => {
    const updatedRows = rows.filter((row) => row.id !== id);
    setRows(updatedRows);
    onSave(courseId, updatedRows);
  };

  const rowsWithFeatures = rows.map((row) => ({
    ...row,
    functions: (
      <div className="feature-elements-container">
        <button
          className="course-manage-btn"
          onClick={() => handleEditClick(row)}
          style={{ background: "#5BC0DE" }}
        >
          <i style={{ color: "#fff" }} className="fas fa-tasks fa-lg"></i>
        </button>
        <button
          onClick={() => handleDelete(row.id)}
          className="course-manage-btn course-manage-btn-danger"
        >
          <i className="fas fa-trash fa-lg"></i>
        </button>
      </div>
    ),
  }));
  return (
    <div>
      <div>
        <Header
          headerDescription="Management of documents required for admission"
          buttons={[
            {
              text: "Add Documents",
              onClick: handleAddDocument,
              style: { width: "200px" },
            },
            {
              text: "Back",
              style: { width: "150px" },
            },
          ]}
        >
          <input
            className="dynamic-input-element"
            style={{ width: "100%", minWidth: "300px" }}
            placeholder="Name of the document"
            value={newDocument}
            onChange={(e) => setNewDocument(e.target.value)}
          ></input>
        </Header>
      </div>
      <div>
        <DynamicTable
          columns={columns}
          rows={rowsWithFeatures}
          page={0}
          totalPages={1}
        />
        <EditDocRequirements
          open={editDocsForm}
          onClose={handleCloseForm}
          selectedDoc={selectedDoc}
          onSave={handleSaveFormData}
        />
      </div>
    </div>
  );
};

export default DocumentRequirements;
