import React, { useState } from "react";
import Header from "../AdminCommonComponents/Header";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import ButtonGroup from "./ButtonGroup";
import EditModuleModal from "./EditModuleModal";

const ModuleCertificate = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const rowsPerPage = 10;
  const [showDropdown, setShowDropdown] = useState(false);
  const { subjectName } = useParams();
  const [editingModuleName, setEditingModuleName] = useState("");

  const [columns, setColumns] = useState({
    Modulname: true,
    Credits: true,
    Universität: true,
    Level: true,
    Niveu: true,
    "Teilbereich 1": true,
    "Teilbereich 2": true,
    Eintragende: true,
  });

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const initialRows = [
    {
      Modulname: "Data Structures",
      Credits: 5,
      Universität: "University of Göttingen",
      Eintragende: "Applicants",
      Niveu: "hoch",
      "Teilbereich 1": "Yes",
      "Teilbereich 2": "No",
    },
    {
      Modulname: "Software Engineering",
      Credits: 6,
      Universität: "University of Göttingen",
      Eintragende: "Applicants",
      Niveu: "mittel",
      "Teilbereich 1": "Yes",
      "Teilbereich 2": "No",
    },
    {
      Modulname: "Algorithms",
      Credits: 4,
      Universität: "University of Göttingen",
      Eintragende: "Applicants",
      Niveu: "niedrig",
      "Teilbereich 1": "Yes",
      "Teilbereich 2": "No",
    },
    {
      Modulname: "Data Structures",
      Credits: 5,
      Universität: "University of Göttingen",
      Eintragende: "Applicants",
      Niveu: "hoch",
      "Teilbereich 1": "Yes",
      "Teilbereich 2": "No",
    },
    {
      Modulname: "Software Engineering",
      Credits: 6,
      Universität: "University of Göttingen",
      Eintragende: "Applicants",
      Niveu: "mittel",
      "Teilbereich 1": "Yes",
      "Teilbereich 2": "No",
    },
    {
      Modulname: "Algorithms",
      Credits: 4,
      Universität: "University of Göttingen",
      Eintragende: "Applicants",
      Niveu: "niedrig",
      "Teilbereich 1": "Yes",
      "Teilbereich 2": "No",
    },
  ];

  const [rowsData, setRowsData] = useState(initialRows);

  const handleSaveEdit = (updatedRow) => {
    const newRows = [...rowsData];
    newRows[editingIndex] = {
      ...newRows[editingIndex],
      ...updatedRow,
      Teilbereich_1: updatedRow.Part ? "Yes" : "No",
      Teilbereich_2: updatedRow.SubPart ? "Yes" : "No",
    };
    setRowsData(newRows);
  };

  const totalPages = 5;

  const paginatedRows = rowsData
    .slice(page * rowsPerPage, (page + 1) * rowsPerPage)
    .map((row, index) => {
      const absoluteIndex = page * rowsPerPage + index;
      return {
        ...row,
        Universität: row.Universität || row.Modulnummer || "", // ✅ dynamic rendering
        "Teilbereich 1": (
          <input
            type="checkbox"
            checked={row.Teilbereich_1 === "Yes"}
            onChange={() => {
              const updatedRows = [...rowsData];
              updatedRows[absoluteIndex].Teilbereich_1 =
                row.Teilbereich_1 === "Yes" ? "No" : "Yes";
              setRowsData(updatedRows);
            }}
          />
        ),
        "Teilbereich 2": (
          <input
            type="checkbox"
            checked={row.Teilbereich_2 === "Yes"}
            onChange={() => {
              const updatedRows = [...rowsData];
              updatedRows[absoluteIndex].Teilbereich_2 =
                row.Teilbereich_2 === "Yes" ? "No" : "Yes";
              setRowsData(updatedRows);
            }}
          />
        ),

        Level: (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "5px",
              width: "100%",
            }}
          >
            <div style={{ marginRight: "18px" }}>
              <ButtonGroup type="decision" document="Motivation" />
            </div>
            <ButtonGroup
              type="manage"
              document="Motivation"
              showViewButton={false}
              onEdit={() => {
                setEditingIndex(absoluteIndex);
                setEditingModuleName(row.Modulname || "Neue Auflage");
                setIsEditModalOpen(true);
              }}
            />
            {row.isNew && (
              <button
                className="course-manage-btn"
                style={{
                  backgroundColor: "#d9534f",
                  color: "white",
                  padding: "6px 12px",
                  marginLeft: "15px",
                }}
                onClick={() => {
                  setRowsData(
                    rowsData.filter((_, idx) => idx !== absoluteIndex)
                  );
                }}
              >
                <i className="fas fa-trash" />
              </button>
            )}
          </div>
        ),
        _rowStyle: row.isNew ? { backgroundColor: "#e6f7e6" } : {},
      };
    });

  const handleCheckboxChange = (column) => {
    setColumns((prev) => ({ ...prev, [column]: !prev[column] }));
  };

  const handleFirstPage = () => setPage(0);
  const handleLastPage = () => setPage(totalPages - 1);
  const handlePreviousPage = () => setPage((prev) => Math.max(prev - 1, 0));
  const handleNextPage = () =>
    setPage((prev) => Math.min(prev + 1, totalPages - 1));
  const handlePageClick = (newPage) => setPage(newPage);

  const handleBack = () => {
    navigate("/faculty/Bewerbungsverwaltung");
  };

  return (
    <div>
      <div>
        <Header
          headerDescription="View of module and language information"
          buttons={[
            {
              text: "Back to Applicant view",
              onClick: handleBack,
              type: "button",
              bgColor: "#337AB7",
              style: { width: "250px" },
            },
          ]}
        >
          <label
            style={{
              color: "black",
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
            }}
          >
            Editing of:
          </label>
          <select
            className="dynamic-input-element"
            style={{ width: "100%", minWidth: "400px" }}
          >
            <option value="Please select the study program">
              Please select the area
            </option>
            <option value="FinTaxAcc">FinTaxAcc</option>
            <option value="MathEcoStat">MathEcoStat</option>
          </select>
        </Header>
      </div>

      <div
        style={{
          maxWidth: "1250px",
          display: "flex",
          margin: "0 auto",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="dynamic-input-element"
          />
          <button
            style={{ height: "50px", width: "50px" }}
            className="course-manage-btn course-manage-btn-primary"
          >
            <i className="fas fa-search fa-lg"></i>
          </button>
          <div>
            <button
              type="button"
              onClick={() => setShowDropdown(!showDropdown)}
              className="btn btn-secondary dropdown-toggle"
              style={{ width: "45px", borderColor: "grey", height: "50px" }}
            >
              <i className="fas fa-caret-down fa-lg"></i>
            </button>
            {showDropdown && (
              <ul
                className="dropdown-menu"
                style={{ padding: "10px", width: "200px" }}
              >
                {Object.keys(columns).map((key) => (
                  <div key={key}>
                    <label>
                      <input
                        type="checkbox"
                        checked={columns[key]}
                        onChange={() => handleCheckboxChange(key)}
                        style={{ marginRight: "8px" }}
                      />
                      {key
                        .replace(/([A-Z])/g, " $1")
                        .replace(/^./, (str) => str.toUpperCase())}
                    </label>
                  </div>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div
          style={{
            maxWidth: "1250px",
            display: "flex",
            marginTop: "40px",
            marginBottom: "40px",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {subjectName && (
            <h2 style={{ color: "#31708f", marginTop: "30px" }}>
              Module Certificate View for: <strong>{subjectName}</strong>
            </h2>
          )}
        </div>
        <DynamicTable
          columns={Object.entries(columns)
            .filter(([, isVisible]) => isVisible)
            .map(([field]) => ({
              label: field.replace(/([A-Z])/g, " $1"),
              field,
            }))}
          rows={paginatedRows}
          page={page}
          totalPages={totalPages}
          tableWidth="2200px"
          handleFirstPage={handleFirstPage}
          handleLastPage={handleLastPage}
          handlePreviousPage={handlePreviousPage}
          handleNextPage={handleNextPage}
          handlePageClick={handlePageClick}
        />
        <EditModuleModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleSaveEdit}
          initialData={{
            ...rowsData[editingIndex],
            Part: rowsData[editingIndex]?.Teilbereich_1 === "Yes",
            SubPart: rowsData[editingIndex]?.Teilbereich_2 === "Yes",
          }}
          moduleTitle={editingModuleName}
        />

        <button
          onClick={() => {
            const newModule = {
              Modulnummer: "",
              Credits: 0,
              Universität: "",
              Eintragende: "Admin",
              isNew: true,
            };
            const newRows = [...rowsData, newModule];
            setRowsData(newRows);
            const newIndex = newRows.length - 1;
            setEditingIndex(newIndex);
            setEditingModuleName("Neue Auflage");
            setIsEditModalOpen(true);
          }}
          style={{
            backgroundColor: "#5BC0DE",
            color: "white",
            marginTop: "20px",
            padding: "10px 20px",
            fontWeight: "bold",
            width: "300px",
            borderRadius: "5px",
            fontSize: "22px",
            marginTop: "50px",
          }}
          className="continue-btn"
        >
          Auflagen hinzufügen
        </button>
      </div>
    </div>
  );
};

export default ModuleCertificate;
