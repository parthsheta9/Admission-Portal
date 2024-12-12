import React, { useState } from "react";
import Header from "../AdminCommonComponents/Header";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import EditDoubleDegreeReq from "./EditDoubleDegreeReq";

const DoubleDegreeRequirements = () => {
  const columns = [
    {
      field: "university",
      label: "University",
      align: "center",
    },
    {
      field: "functions",
      label: "Functions",
      align: "center",
    },
  ];

  const [rows, setRows] = useState([
    { id: 1, university: "University A" },
    { id: 2, university: "University B" },
    { id: 3, university: "University C" },
    { id: 4, university: "University D" },
    { id: 5, university: "University E" },
  ]);

  const [editDegreeForm, setEditDegreeForm] = useState(false);
  const [selectedDegree, setSelectedDegree] = useState(null);
  const [newUniversity, setNewUniversity] = useState("");

  const handleEditClick = (degree) => {
    setSelectedDegree(degree);
    setEditDegreeForm(true);
  };

  const handleAddUniversity = () => {
    if (!newUniversity.trim()) {
      return;
    }

    const newDegree = {
      id: Date.now(),
      university: newUniversity,
    };

    console.log(`Added University: ${newUniversity}`);
    setRows((prevRows) => [...prevRows, newDegree]);
    setSelectedDegree(newDegree);
    setEditDegreeForm(true);
    setNewUniversity("");
  };

  const handleCloseForm = () => {
    setEditDegreeForm(false);
  };

  const handleSaveFormData = (updatedDegree) => {
    const updatedRows = rows.map((row) =>
      row.id === selectedDegree.id ? { ...row, ...updatedDegree } : row
    );
    setRows(updatedRows);
    setEditDegreeForm(false);
  };

  const handleDelete = (id) => {
    setRows((prevRows) => prevRows.filter((row) => row.id !== id));
  };

  const rowsWithFeatures = rows.map((row, index) => ({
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
          className="course-manage-btn"
          onClick={() => console.log("Edit course at index", index)}
          style={{ background: "#5Cb85C" }}
        >
          <i style={{ color: "#fff" }} className="fas fa-download fa-lg"></i>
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
          headerDescription="administration of the double degree programs"
          buttons={[
            {
              text: "Add University",
              onClick: handleAddUniversity,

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
            placeholder="Name of the University"
            value={newUniversity}
            onChange={(e) => setNewUniversity(e.target.value)}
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
        <EditDoubleDegreeReq
          open={editDegreeForm}
          onClose={handleCloseForm}
          selectedDegree={selectedDegree}
          onSave={handleSaveFormData}
        />
      </div>
    </div>
  );
};

export default DoubleDegreeRequirements;
