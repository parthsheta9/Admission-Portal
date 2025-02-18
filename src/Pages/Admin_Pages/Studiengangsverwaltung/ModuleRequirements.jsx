// ModuleRequirements.jsx
import React, { useState, useEffect } from "react";
import Header from "../AdminCommonComponents/Header";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import EditPreRequisites from "./EditPreRequisites";
import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
import {
  getRequirements,
  deleteRequirement,
} from "../../../Apis/Admin_APIs/StudiengangsVerwaltug_APIs";
import useHandleBack from "./useHandleBack";
import LoadingAnimation from "../../User_Pages/LoadingAnimation/LoadingAnimation";
import SaveDataPopup from "../../User_Pages/Courses/CommonComponents/SaveDataPopup";
import { Margin, Padding } from "@mui/icons-material";
import { useParams } from "react-router-dom";

const ModuleRequirements = () => {
  const navigateBack = useHandleBack();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  const queryClient = useQueryClient();
  const { application_form_id } = useParams();
  console.log("Received application_form_id:", application_form_id);

  const {
    data: requirementsResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["requirements", application_form_id],
    queryFn: () => getRequirements(application_form_id),
    enabled: Boolean(application_form_id),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteRequirement,
    onSuccess: (_, id) => {
      queryClient.setQueryData(
        ["requirements", application_form_id],
        (oldData) => {
          if (!oldData) return oldData;
          return {
            ...oldData,
            data: oldData.data.filter((row) => row.id !== id),
          };
        }
      );

      queryClient.invalidateQueries(["requirements", application_form_id]); // Ensure fresh data
      setIsDialogOpen(false); // Close the popup
    },
  });

  const columns = [
    { field: "series", label: "Reihenfolge", align: "center" },
    {
      field: "name_de",
      label: "Fach/Fächer (Gesamt)",
      align: "center",
    },
    {
      field: "credits",
      label: "Credits (Gesamt)",
      align: "center",
    },
    {
      field: "credits_scientific_level",
      label: "Credits wissenschaftliches Niveau",
      align: "center",
    },
    {
      field: "ranking",
      label: "Ranking",
      align: "center",
    },
    {
      field: "functions",
      label: "Funktionen",
      align: "center",
    },
  ];

  const [rows, setRows] = useState([]);
  const [editPreRequisiteForm, setEditPreRequisiteForm] = useState(false);
  const [selectedModule, setSelectedModule] = useState(null);
  const [deleteTargetRow, setDeleteTargetRow] = useState(null);

  // Once data is fetched, map it to the rows structure
  useEffect(() => {
    if (requirementsResponse?.data) {
      const fetchedRequirements = requirementsResponse.data;
      console.log(requirementsResponse.data);

      // Map fetched requirements to your row structure
      const mappedRows = fetchedRequirements.map((req, index) => ({
        id: req.id,
        series: index + 1,
        name_de: req.name_de || "N/A",
        credits: req.credits !== null ? req.credits : "N/A",
        credits_scientific_level:
          req.credits_scientific_level !== null
            ? req.credits_scientific_level
            : "N/A",
        ranking:
          req.ranking === true ? "Ja" : req.ranking === false ? "Nein" : "N/A",

        // Add any other fields you need
      }));

      console.log(mappedRows);

      setRows(mappedRows);
    }
  }, [requirementsResponse]);

  const handleEditClick = (module) => {
    setSelectedModule(module);
    setEditPreRequisiteForm(true);
  };

  const handleCloseForm = () => {
    setEditPreRequisiteForm(false);
  };

  const handleSaveFormData = (updatedModule) => {
    if (!selectedModule) {
      console.error("Selected module is null or undefined.");
      return;
    }

    // Update the row in state
    setRows((prevRows) =>
      prevRows.map((row) =>
        row.id === selectedModule.id ? { ...row, ...updatedModule } : row
      )
    );
    setEditPreRequisiteForm(false);
    setSelectedModule(null);

    // Here you would also call an API to save the updated data
  };

  const handleDelete = (row) => {
    setDeleteTargetId(row.id); // Set the target ID for deletion
    setDeleteTargetRow(row); // Store the entire row for further reference if needed
    setIsDialogOpen(true); // Open the confirmation dialog
  };

  const confirmDelete = () => {
    if (!deleteTargetId) {
      console.error("No deleteTargetId set. Cannot proceed with deletion.");
      return;
    }

    deleteMutation.mutate(deleteTargetId, {
      onSuccess: () => {
        setRows((prevRows) =>
          prevRows.filter((row) => row.id !== deleteTargetId)
        );
        setIsDialogOpen(false); // Close the popup
      },
      onError: (error) => {
        console.error("Error deleting the requirement:", error);
        setIsDialogOpen(false); // Close the popup on error as well
      },
    });
  };

  const handleAddPrerequisite = () => {
    const newModule = {
      id: null, // Backend expects null for new entries
      series: rows.length + 1,
      name_de: "",
      credits: "",
      credits_scientific_level: "",
      ranking: null,
    };

    setRows((prevRows) => [...prevRows, newModule]);
    setSelectedModule(newModule);
    setEditPreRequisiteForm(true);
  };

  const rowsWithFeatures =
    requirementsResponse?.data?.map((row, index) => ({
      ...row,
      series: index + 1,
      name_de: row.name_de || "N/A",
      credits: row.credits !== null ? row.credits : "N/A",
      credits_scientific_level:
        row.credits_scientific_level !== null
          ? row.credits_scientific_level
          : "N/A",
      ranking:
        row.ranking === true ? "Ja" : row.ranking === false ? "Nein" : "N/A",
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
            onClick={() => handleDelete(row)}
            className="course-manage-btn course-manage-btn-danger"
          >
            <i className="fas fa-trash fa-lg"></i>
          </button>
        </div>
      ),
    })) || [];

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
          headerDescription="Verwaltung der Voraussetzungen"
          buttons={[
            {
              text: "Voraussetzungen hinzufügen",
              style: { width: "300px" },
              onClick: handleAddPrerequisite,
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
        <EditPreRequisites
          open={editPreRequisiteForm}
          onClose={handleCloseForm}
          selectedModule={selectedModule}
          onSave={handleSaveFormData}
          application_form_id={application_form_id}
          requirement_id={selectedModule?.id}
        />
        <SaveDataPopup
          headerText="Löschung bestätigen"
          bodyText={[
            "Sind Sie sicher, dass Sie diese Anforderung löschen möchten? Diese Aktion kann nicht rückgängig gemacht werden.",
          ]}
          buttonColor="#D9534F"
          isDialogOpen={isDialogOpen}
          setIsDialogOpen={setIsDialogOpen}
          navPath="#" // No navigation for delete
          handleConfirm={confirmDelete}
          handleCancel={() => setIsDialogOpen(false)}
          confirmButtonText="Bestätigen" //
          cancelButtonText="Zurück" //
        />
      </div>
    </div>
  );
};

export default ModuleRequirements;
