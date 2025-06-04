import React, { useState } from "react";
import Header from "../AdminCommonComponents/Header";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import ButtonGroup from "./ButtonGroup";

const ModuleCertificate = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const rowsPerPage = 10;
  const [showDropdown, setShowDropdown] = useState(false);
  const { subjectName } = useParams();

  const [columns, setColumns] = useState({
    Modulname: true,
    Credits: true,
    Universität: true,
    Level: true,
    Eintragende: true,
  });

  const totalPages = 5;

  const rows = [
    {
      Modulname: "Data Structures",
      Credits: 5,
      Universität: "University of Göttingen",
      Level: (
        <div style={{ display: "flex", gap: "5px" }}>
          <ButtonGroup type="decision" document="Motivation" />
          <ButtonGroup type="manage" document="Motivation" />
        </div>
      ),
      Eintragende: "Applicants",
    },
    {
      Modulname: "Software Engineering",
      Credits: 6,
      Universität: "University of Göttingen",
      Level: (
        <div style={{ display: "flex", gap: "5px" }}>
          <ButtonGroup type="decision" document="Motivation" />
          <ButtonGroup type="manage" document="Motivation" />
        </div>
      ),
      Eintragende: "Applicants",
    },
    {
      Modulname: "Algorithms",
      Credits: 4,
      Universität: "University of Göttingen",
      Level: (
        <div style={{ display: "flex", gap: "5px" }}>
          <ButtonGroup type="decision" document="Motivation" />
          <ButtonGroup type="manage" document="Motivation" />
        </div>
      ),
      Eintragende: "Applicants",
    },
  ];

  const paginatedRows = rows.slice(
    page * rowsPerPage,
    (page + 1) * rowsPerPage
  );

  const handleCheckboxChange = (column) => {
    setColumns((prev) => ({ ...prev, [column]: !prev[column] }));
  };
  const handleFirstPage = () => setPage(1);
  const handleLastPage = () => setPage(totalPages);
  const handlePreviousPage = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNextPage = () =>
    setPage((prev) => Math.min(prev + 1, totalPages));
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
          rows={rows}
          tableWidth="1500px"
          handleFirstPage={handleFirstPage}
          handleLastPage={handleLastPage}
          handlePreviousPage={handlePreviousPage}
          handleNextPage={handleNextPage}
          handlePageClick={handlePageClick}
        />
      </div>
    </div>
  );
};

export default ModuleCertificate;
