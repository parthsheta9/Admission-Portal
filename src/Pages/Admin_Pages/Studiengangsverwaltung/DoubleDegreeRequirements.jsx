import React, { useState, useEffect } from "react";
import Header from "../AdminCommonComponents/Header";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import EditDoubleDegreeReq from "./EditDoubleDegreeReq";
import useHandleBack from "./useHandleBack";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
import {
  getDoubleDegreeRequirements,
  deleteDoubleDegreeRequirements,
  activateDoubleDegree,
} from "../../../Apis/Admin_APIs/StudiengangsVerwaltug_APIs";
import LoadingAnimation from "../../User_Pages/LoadingAnimation/LoadingAnimation";
import SaveDataPopup from "../../User_Pages/Courses/CommonComponents/SaveDataPopup";
import { useUniversityData } from "../../../contexts/UniversityData";
import { useParams } from "react-router-dom";
import { useToastError } from "../../../contexts/ToastErrorContext";

const DoubleDegreeRequirements = () => {
  const navigateBack = useHandleBack();
  const location = useLocation();
  const { showToastError, showToastSuccess } = useToastError();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const { application_form_id } = useParams();
  console.log("Received application_form_id:", application_form_id);

  const { universityList, mappedUniOptions, getUniversityName } =
    useUniversityData();

  console.log(universityList, "universityList");
  console.log(mappedUniOptions, "mappedUniOptions");

  const semesters = location.state?.semesters;

  const {
    data: doubleDegreeRequirementsResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["doubleDegreeRequirements", application_form_id],
    queryFn: () => getDoubleDegreeRequirements(application_form_id),
    enabled: Boolean(application_form_id),
  });

  const { mutate: activateDoubleDegreeMutation } = useMutation({
    mutationFn: activateDoubleDegree,
    onSuccess: (data) => {
      // Show success toast on successful API response
      showToastSuccess("Doppelabschlussstatus erfolgreich aktualisiert.");
    },
    onError: (error) => {
      // Show error toast if there's an issue with the API request
      showToastError(
        "Beim Aktualisieren des Status ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut."
      );
      console.error("Error while updating double degree status:", error);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteDoubleDegreeRequirements,
    onSuccess: () => {
      showToastSuccess();
      console.log(`Doppelabschluss erfolgreich gelöscht.`);
      setRows((prevRows) =>
        prevRows.filter((row) => row.id !== deleteTargetId)
      );
      setIsDialogOpen(false); // Close the popup
    },
    onError: (error) => {
      showToastError("Fehler beim Löschen des Doppelabschlusses !");
      console.error("Error deleting the double degree:", error);
      alert("Failed to delete the double degree. Please try again.");
      setIsDialogOpen(false); // Close the popup
    },
  });

  const columns = [
    {
      field: "universityName",
      label: "Universität",
      align: "center",
    },
    {
      field: "functions",
      label: "Funktionen",
      align: "center",
    },
  ];

  const [rows, setRows] = useState([]);

  const [editDegreeForm, setEditDegreeForm] = useState(false);
  const [selectedDegree, setSelectedDegree] = useState(null);

  useEffect(() => {
    if (doubleDegreeRequirementsResponse?.data) {
      const fetchedDoubleDegreeRequirements =
        doubleDegreeRequirementsResponse.data;

      console.log(
        fetchedDoubleDegreeRequirements,
        "fetchedDoubleDegreeRequirements"
      );

      // Map fetched requirements to your row structure
      const mappedRows = fetchedDoubleDegreeRequirements.map((req) => ({
        id: req.id,
        university_id: req.university_id,
        universityName: getUniversityName(req.university_id),
        isActive: req.active,
      }));

      setRows(mappedRows);
      console.log(mappedRows, "mappedRows");
    }
  }, [doubleDegreeRequirementsResponse, universityList, mappedUniOptions]);

  const handleEditClick = (degree) => {
    setSelectedDegree(degree);
    setEditDegreeForm(true);
  };

  const handleAddUniversity = () => {
    const newDoubleDegreeRequirement = {
      id: null,
      university_id: null,
      isActive: null,
    };

    setRows((prevRows) => [...prevRows, newDoubleDegreeRequirement]);
    setSelectedDegree(newDoubleDegreeRequirement);
    setEditDegreeForm(true);
  };

  const handleCloseForm = () => {
    setEditDegreeForm(false);
  };

  const handleSaveFormData = (updatedDegree) => {
    setRows((prevRows) =>
      prevRows.map((row) =>
        row.id === updatedDegree.id ? { ...row, ...updatedDegree } : row
      )
    );
    setEditDegreeForm(false);
  };

  const handleDelete = (id) => {
    console.log("Opening SaveDataPopup for double degree ID:", id);
    setDeleteTargetId(id); // Set the target ID
    setIsDialogOpen(true); // Open the confirmation dialog
  };

  const confirmDelete = () => {
    if (!deleteTargetId) return;

    deleteMutation.mutate(deleteTargetId);
  };

  const toggleActiveStatus = (id) => {
    const row = rows.find((row) => row.id === id);

    if (row) {
      const updatedRow = {
        id: row.id,
        active: !row.isActive,
      };
      setRows((prevRows) =>
        prevRows.map((prevRow) =>
          prevRow.id === id
            ? { ...prevRow, isActive: !prevRow.isActive }
            : prevRow
        )
      );
      activateDoubleDegreeMutation(updatedRow);
    }
  };

  const rowsWithFeatures = rows.map((row) => ({
    ...row,
    university: row.isActive
      ? row.university
      : `${row.university} (nicht aktiv)`,
    functions: (
      <div className="feature-elements-container">
        {row.isActive ? (
          <>
            <button
              className="course-manage-btn"
              onClick={() => handleEditClick(row)}
              style={{ background: "#5BC0DE" }}
            >
              <i style={{ color: "#fff" }} className="fas fa-tasks fa-lg"></i>
            </button>
            <button
              className="course-manage-btn"
              onClick={() => toggleActiveStatus(row.id)}
              style={{ background: "#5Cb85C" }}
            >
              <i
                style={{ color: "#fff" }}
                className="fas fa-download fa-lg"
              ></i>
            </button>
            <button
              onClick={() => handleDelete(row.id)}
              className="course-manage-btn course-manage-btn-danger"
            >
              <i className="fas fa-trash fa-lg"></i>
            </button>
          </>
        ) : (
          <>
            <button
              className="course-manage-btn"
              onClick={() => toggleActiveStatus(row.id)}
              style={{ background: "#f0ad4e" }}
            >
              <i style={{ color: "#fff" }} className="fas fa-upload fa-lg"></i>
            </button>
            <button
              onClick={() => handleDelete(row.id)}
              className="course-manage-btn course-manage-btn-danger"
            >
              <i className="fas fa-trash fa-lg"></i>
            </button>
          </>
        )}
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
          headerDescription="Verwaltung der Double Degree Programme"
          buttons={[
            {
              text: "Universität hinzufügen",
              onClick: handleAddUniversity,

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
          tableWidth={1400}
        />
        <EditDoubleDegreeReq
          open={editDegreeForm}
          onClose={handleCloseForm}
          onSave={handleSaveFormData}
          application_form_id={application_form_id}
          double_degree_id={selectedDegree?.id}
          semesters={semesters}
        />
        <SaveDataPopup
          headerText="Löschung bestätigen"
          bodyText={[
            "Sind Sie sicher, dass Sie dieses Double-Degree-Programm löschen möchten? Diese Aktion kann nicht rückgängig gemacht werden?",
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

export default DoubleDegreeRequirements;
