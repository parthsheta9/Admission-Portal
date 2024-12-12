import React, { useState } from "react";
import Header from "../AdminCommonComponents/Header";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import EditPreRequisites from "./EditPreRequisites";
import { useForm } from "react-hook-form";

const ModuleRequirements = () => {
  const { register, handleSubmit, setValue, reset } = useForm();
  const columns = [
    { field: "series", label: "Series", align: "center" },
    {
      field: "subject",
      label: "subject / subjects (total)",
      align: "center",
    },
    {
      field: "credits",
      label: "Credits (Total)",
      align: "center",
    },
    {
      field: "subject_part",
      label: "subject / subjects (part)",
      align: "center",
    },
    {
      field: "part_credits",
      label: "Credits (part)",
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
      series: 1,
      subject: "Maths",
      credits: "20",
      subject_part: 5,
      part_credits: "52",
    },
    {
      id: 2,
      series: 2,
      subject: "Science",
      credits: "12",
      subject_part: 4,
      part_credits: "24",
    },
    {
      id: 3,
      series: 3,
      subject: "History",
      credits: "53",
      subject_part: 6,
      part_credits: "12",
    },
    {
      id: 4,
      series: 4,
      subject: "Informatik",
      credits: "22",
      subject_part: 5,
      part_credits: "40",
    },
    {
      id: 5,
      series: 5,
      subject: "Business Administration",
      credits: "54",
      subject_part: 4,
      part_credits: "20",
    },
  ]);

  const [editPreRequisiteForm, setEditPreRequisiteForm] = useState(false);
  const [selectedModule, setSelectedModule] = useState(null);
  const [newSubject, setNewSubject] = useState("");
  const [newCredits, setNewCredits] = useState("");

  const handleEditClick = (module) => {
    setSelectedModule(module);
    setEditPreRequisiteForm(true);
  };

  const handleCloseForm = () => {
    setEditPreRequisiteForm(false);
  };

  const handleSaveFormData = (updatedModule) => {
    setRows((prevRows) =>
      prevRows.map((row) =>
        row.id === selectedModule.id ? { ...row, ...updatedModule } : row
      )
    );
    setEditPreRequisiteForm(false);
  };

  const handleDelete = (id) => {
    setRows((prevRows) => prevRows.filter((row) => row.id !== id));
  };

  const handleAddPrerequisite = () => {
    const newModule = {
      id: Date.now(),
      series: rows.length + 1,
      subject: newSubject || "N/A",
      credits: newCredits || "N/A",
      subject_part: 0, // Default part value
      part_credits: "0", // Default part credits
    };

    console.log(`Subject: ${newSubject}, Credits: ${newCredits}`);

    setRows((prevRows) => [...prevRows, newModule]);
    setNewSubject("");
    setNewCredits("");
    setSelectedModule(newModule);
    setEditPreRequisiteForm(true);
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
          headerDescription="management of the requirements"
          buttons={[
            {
              text: "Add Prerequistine",
              style: { width: "200px" },
              onClick: handleAddPrerequisite,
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
            placeholder="Specify Subject(s)"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
          ></input>
          <input
            className="dynamic-input-element"
            style={{ width: "100%", minWidth: "300px" }}
            placeholder="Specify the number of credit(s)"
            value={newCredits}
            type="number"
            onChange={(e) => setNewCredits(e.target.value)}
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
        <EditPreRequisites
          open={editPreRequisiteForm}
          onClose={handleCloseForm}
          selectedModule={selectedModule}
          onSave={handleSaveFormData}
        />
      </div>
    </div>
  );
};

export default ModuleRequirements;
