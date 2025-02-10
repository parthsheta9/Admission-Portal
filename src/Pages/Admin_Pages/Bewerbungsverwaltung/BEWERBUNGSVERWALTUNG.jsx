// BEWERBUNGSVERWALTUNG.jsx
import React, { useState } from "react";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import Header from "../AdminCommonComponents/Header";
import { Link } from "react-router-dom";
import StatusModal, { getStatusButton } from "./StatusModal";

const BEWERBUNGSVERWALTUNG = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;
  const [openForm, setOpenForm] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [moduleCategory, setModuleCategory] = useState(
    "Please select the study program"
  );
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(null);
  const [editingRow, setEditingRow] = useState(null);

  const [moduleDatabankRow, setModuleDatabankRow] = useState([
    {
      firstName: "John",
      lastName: "Doe",
      pointsGrade: "85",
      pointsTotal: "100",
      ranking: "1",
      status: "initial",
      lastEdited: "01.07.2024",
    },
    {
      firstName: "Jane",
      lastName: "Smith",
      pointsGrade: "78",
      pointsTotal: "100",
      ranking: "2",
      status: "Selected for Interview",
      lastEdited: "02.07.2024",
    },
    {
      firstName: "Sam",
      lastName: "Wilson",
      pointsGrade: "60",
      pointsTotal: "100",
      ranking: "3",
      status: "Rejected",
      lastEdited: "03.07.2024",
    },
    {
      firstName: "Pear",
      lastName: "Wilson",
      pointsGrade: "60",
      pointsTotal: "100",
      ranking: "3",
      status: "initial",
      lastEdited: "03.07.2024",
    },
  ]);

  const [columns, setColumns] = useState({
    firstName: true,
    lastName: true,
    pointsGrade: true,
    pointsTotal: true,
    ranking: true,
    status: true,
    lastEdited: true,
    editing: true,
  });

  const totalPages = Math.ceil(moduleDatabankRow.length / rowsPerPage);
  const paginatedRows = moduleDatabankRow.slice(
    page * rowsPerPage,
    (page + 1) * rowsPerPage
  );

  const renderEditingButtons = (index) => (
    <div className="feature-elements-container">
      <Link to="/admin/Bewerbungsverwaltung/admin-personal-data">
        <button className="course-manage-btn" style={{ background: "#5Cb85C" }}>
          <i style={{ color: "#fff" }} className="fas fa-user fa-lg"></i>
        </button>
      </Link>
      <Link to="/admin/Bewerbungsverwaltung/work-related-data">
        <button className="course-manage-btn" style={{ background: "#5Cb85C" }}>
          <i style={{ color: "#fff" }} className="fas fa-briefcase fa-lg"></i>
        </button>
      </Link>
      <Link to="/admin/Bewerbungsverwaltung/module-certificate">
        <button className="course-manage-btn" style={{ background: "#337AB7" }}>
          <i style={{ color: "#fff" }} className="fas fa-list fa-lg"></i>
        </button>
      </Link>
      <Link to="/admin/Bewerbungsverwaltung/uploaded-data">
        <button className="course-manage-btn" style={{ background: "#337AB7" }}>
          <i style={{ color: "#fff" }} className="fas fa-folder-open fa-lg"></i>
        </button>
      </Link>
      <Link to="/admin/Bewerbungsverwaltung/list-of-requirements">
        <button className="course-manage-btn" style={{ background: "#5bc0de" }}>
          <i style={{ color: "#fff" }} className="fas fa-font fa-lg"></i>
        </button>
      </Link>
    </div>
  );

  const openStatusModal = (rowIndex, currentStatus) => {
    setEditingRow(rowIndex + page * rowsPerPage);
    setCurrentStatus(currentStatus);
    setShowStatusModal(true);
  };

  const closeModal = () => {
    setShowStatusModal(false);
    setEditingRow(null);
    setCurrentStatus(null);
  };

  const saveStatus = (newStatus) => {
    const updatedRows = [...moduleDatabankRow];
    updatedRows[editingRow] = {
      ...updatedRows[editingRow],
      status: newStatus,
      lastEdited: new Date().toLocaleDateString("de-DE"),
    };
    setModuleDatabankRow(updatedRows);
    closeModal();
  };

  const rowsWithFeatures = paginatedRows.map((row, index) => ({
    ...row,
    status: getStatusButton(row.status, () =>
      openStatusModal(index, row.status)
    ),
    editing: renderEditingButtons(index),
  }));

  const handleCheckboxChange = (column) => {
    setColumns((prev) => ({ ...prev, [column]: !prev[column] }));
  };

  return (
    <div>
      <Header
        headerDescription="Processing of applications"
        buttons={[
          {
            text: "Choose",
            onClick: () => setOpenForm(true),
            type: "button",
            bgColor: "#5Bc0DE",
            style: { width: "150px" },
          },
        ]}
      >
        <select
          className="dynamic-input-element"
          value={moduleCategory}
          onChange={(e) => setModuleCategory(e.target.value)}
          style={{ width: "100%", minWidth: "400px" }}
        >
          <option value="Please select the study program">
            Please select the study program
          </option>
          <option value="FinTaxAcc">FinTaxAcc</option>
          <option value="MathEcoStat">MathEcoStat</option>
        </select>
        <select
          className="dynamic-input-element"
          value={moduleCategory}
          onChange={(e) => setModuleCategory(e.target.value)}
          style={{ width: "100%", minWidth: "400px" }}
        >
          <option value="Please select the Semester">
            Please select the Semester
          </option>
          <option value="Winter 2024-25">Winter 2024-25</option>
          <option value="Summer 2025">Summer 2025</option>
        </select>
      </Header>

      <div>
        <p
          style={{
            textAlign: "center",
            fontWeight: "bold",
            fontSize: "20px",
            color: "#777777",
            marginTop: "20px",
          }}
        >
          List of all applications in the Finance, Accounting and Taxation
          degree program for the winter semester 2023/2024
        </p>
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
            className="dynamic-input-element"
            style={{ width: "250px", height: "44px" }}
            placeholder="Search..."
          />
          <button className="course-manage-btn course-manage-btn-primary">
            <i className="fas fa-search fa-lg"></i>
          </button>
          <div>
            <button
              className="btn btn-secondary dropdown-toggle"
              type="button"
              onClick={() => setShowDropdown(!showDropdown)}
              style={{ width: "45px", borderColor: "grey", height: "44px" }}
            >
              <i className="fas fa-caret-down fa-lg"></i>
            </button>
            {showDropdown && (
              <ul className="dropdown-menu" style={{ padding: "10px" }}>
                {Object.keys(columns).map((key) => (
                  <div key={key}>
                    <label>
                      <input
                        type="checkbox"
                        checked={columns[key]}
                        onChange={() => handleCheckboxChange(key)}
                        style={{ margin: "5px" }}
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
        <DynamicTable
          columns={Object.entries(columns)
            .filter(([, isVisible]) => isVisible)
            .map(([field]) => ({
              label: field.replace(/([A-Z])/g, " $1"),
              field,
            }))}
          rows={rowsWithFeatures}
          page={page}
          totalPages={totalPages}
          tableWidth="1500px"
          sortable={true}
          handleFirstPage={() => setPage(0)}
          handleLastPage={() => setPage(totalPages - 1)}
          handlePreviousPage={() => setPage((prev) => Math.max(prev - 1, 0))}
          handleNextPage={() =>
            setPage((prev) => Math.min(prev + 1, totalPages - 1))
          }
          handlePageClick={(pageNumber) => setPage(pageNumber)}
        />
        <StatusModal
          isOpen={showStatusModal}
          onClose={closeModal}
          currentStatus={currentStatus}
          onSave={saveStatus}
        />
      </div>
    </div>
  );
};

export default BEWERBUNGSVERWALTUNG;
