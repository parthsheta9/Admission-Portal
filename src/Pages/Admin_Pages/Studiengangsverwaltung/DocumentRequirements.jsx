import React, { useState, useEffect } from "react";
import Header from "../AdminCommonComponents/Header";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import EditDocRequirements from "./EditDocRequirements";
import useHandleBack from "./useHandleBack";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
import LoadingAnimation from "../../User_Pages/LoadingAnimation/LoadingAnimation";
import {
  getDocumentRequirements,
  deleteDocumentRequirements,
} from "../../../Apis/Admin_APIs/StudiengangsVerwaltug_APIs";
import { useParams } from "react-router-dom";
import SaveDataPopup from "../../User_Pages/Courses/CommonComponents/SaveDataPopup";
import { getDocList } from "../../../Apis/Admin_APIs/StudiengangsVerwaltug_APIs";

const DocumentRequirements = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const navigateBack = useHandleBack();
  const location = useLocation();
  const queryClient = useQueryClient();
  const { application_form_id } = useParams();
  console.log("Received application_form_id:", application_form_id);

  const semesters = location.state?.semesters;

  const {
    data: documentRequirementsResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["documentRequirements", application_form_id],
    queryFn: () => getDocumentRequirements(application_form_id),
    enabled: Boolean(application_form_id),
  });

  const { data: getDocListData } = useQuery({
    queryKey: ["getDocList"],
    queryFn: () => getDocList(),
  });

  console.log(documentRequirementsResponse, "documentRequirementsResponse");

  const deleteMutation = useMutation({
    mutationFn: deleteDocumentRequirements,
    onSuccess: () => {
      console.log(
        `Double degree with ID ${deleteTargetId} deleted successfully.`
      );
      setRows((prevRows) =>
        prevRows.filter((row) => row.id !== deleteTargetId)
      );
      setIsDialogOpen(false); // Close the popup
    },
    onError: (error) => {
      console.error("Error deleting the double degree:", error);
      setIsDialogOpen(false); // Close the popup
    },
  });

  const columns = [
    {
      field: "name_de",
      label: "Liste der zur Zulassung benötigten Dokument",
      align: "center",
    },
    {
      field: "type",
      label: "Art",
      align: "center",
    },
    {
      field: "functions",
      label: "Funktionen",
      align: "center",
    },
  ];

  const [rows, setRows] = useState([]);
  const [editDocsForm, setEditDocForm] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [newDocument, setNewDocument] = useState("");

  useEffect(() => {
    if (documentRequirementsResponse?.data && getDocListData?.data) {
      const fetchedDocumentRequirements = documentRequirementsResponse.data;

      const docListMap = getDocListData?.data?.reduce((acc, doc) => {
        acc[doc.id] = doc?.name_de; // Assuming `name_de` is the document name
        return acc;
      }, {});

      const mappedRows = fetchedDocumentRequirements.map((req) => ({
        id: req.id,
        name_de: req.name_de,
        type: docListMap[req.document_id] || "Unbekanntes Dokument",
        document_id: req.document_id,
      }));
      setRows(mappedRows);
      console.log(fetchedDocumentRequirements, "fetchedDocumentRequirements");
    }
  }, [documentRequirementsResponse?.data, getDocListData?.data]);

  const handleEditClick = (doc) => {
    setSelectedDoc(doc);
    setEditDocForm(true);
  };
  const handleAddDocument = () => {
    const newDoc = {
      id: null,
      name_de: "",
      type: "",
    };

    console.log(`Added Document: ${newDocument}`);
    setRows((prevRows) => [...prevRows, newDoc]);
    setSelectedDoc(newDoc);
    setEditDocForm(true);
  };

  const handleCloseForm = () => {
    setEditDocForm(false);
  };

  const handleSaveFormData = (updatedDoc) => {
    const updatedRows = rows.map((row) =>
      row.id === selectedDoc.id ? { ...row, ...updatedDoc } : row
    );
    setRows(updatedRows);

    setEditDocForm(false);
  };

  const handleDelete = (id) => {
    console.log("Opening SaveDataPopup for double degree ID:", id);
    setDeleteTargetId(id); // Set the target ID
    setIsDialogOpen(true); // Open the confirmation dialog
  };

  const confirmDelete = () => {
    if (!deleteTargetId) return;
    console.log(deleteTargetId, "delete doc req");
    deleteMutation.mutate(deleteTargetId);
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

  if (isLoading) {
    return <LoadingAnimation />;
  }

  if (isError) {
    return <div>There was an error loading the requirements.</div>;
  }

  return (
    <div>
      <div>
        <Header
          headerDescription="Verwaltung der für die Zulassung benötigten Dokumente"
          buttons={[
            {
              text: "Dokument hinzufügen",
              onClick: handleAddDocument,
              style: { width: "250px" },
            },
            {
              text: "Zurück",
              onClick: navigateBack,
              style: { width: "150px" },
            },
          ]}
        ></Header>
      </div>
      <div>
        <DynamicTable
          columns={columns}
          rows={rowsWithFeatures}
          page={0}
          totalPages={1}
          tableWidth={1600}
        />
        <div style={{ height: "300px" }}></div>
        <EditDocRequirements
          open={editDocsForm}
          onClose={handleCloseForm}
          selectedDoc={selectedDoc}
          onSave={handleSaveFormData}
          semesters={semesters}
          application_form_id={application_form_id}
          relevant_document_id={selectedDoc?.id}
        />
        <SaveDataPopup
          headerText="Löschung bestätigen"
          bodyText={[
            "Sind Sie sicher, dass Sie dieses Double-Degree-Programm löschen möchten? Diese Aktion kann nicht rückgängig gemacht werden.",
          ]}
          buttonColor="#D9534F"
          isDialogOpen={isDialogOpen}
          setIsDialogOpen={setIsDialogOpen}
          handleConfirm={confirmDelete}
          handleCancel={() => setIsDialogOpen(false)}
          confirmButtonText="Bestätigen"
          cancelButtonText="Zurück"
        />
      </div>
    </div>
  );
};

export default DocumentRequirements;
