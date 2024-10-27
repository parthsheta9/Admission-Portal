import React, { useState } from "react";
import Header from "../AdminCommonComponents/Header";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import { useNavigate } from "react-router-dom";

const ModuleCertificate = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const rowsPerPage = 10;
  const [showDropdown, setShowDropdown] = useState(false);

  const [columns, setColumns] = useState({
    moduleName: true,
    credits: true,
    university: true,
    level: true,
    applicants: true,
  });

  const totalPages = 5;

  const rows = [
    {
      moduleName: "Data Structures",
      credits: 5,
      university: "University of Göttingen",
      level: "Undergraduate",
      applicants: 30,
    },
    {
      moduleName: "Software Engineering",
      credits: 6,
      university: "University of Göttingen",
      level: "Postgraduate",
      applicants: 25,
    },
    {
      moduleName: "Algorithms",
      credits: 4,
      university: "University of Göttingen",
      level: "Undergraduate",
      applicants: 20,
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
    navigate("/Bewerbungsverwaltung");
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
            {
              text: "Additional Language information",
              onClick: () => console.log("Clicked"),
              type: "button",
              style: { width: "310px" },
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
            marginTop: "50px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <p
            style={{
              textAlign: "center",
              color: "#31708f",
              fontWeight: "bold",
            }}
          >
            Modules by Lennard Wigbers pending examination So far,
          </p>
          <p style={{ textAlign: "justify", marginTop: "10px" }}>
            have been confirmed in the area of ​​mathematics, statistics or
            econometrics and there are 10 credits of requirements. The area is
            therefore fulfilled. So far, 13/60 have been confirmed in the area
            of ​​business administration and economics and there are 18 credits
            of requirements. This means that 29 credits are missing . So far,
            12/10 have been confirmed in the area of ​​unicorn research and
            there are 1 credit of requirements. The area is therefore fulfilled.
            So far, 0/23 have been confirmed in the area of ​​xxx and there are
            0 credits of requirements. This means that 23 credits are missing .
            So far, 0/6 have been confirmed in the area of ​​capitalism research
            and there are 0 credits of requirements. This means that 6 credits
            are missing. A total of 34 credits are missing .
          </p>
        </div>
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

        <DynamicTable
          columns={Object.entries(columns)
            .filter(([, isVisible]) => isVisible)
            .map(([field]) => ({
              label: field.replace(/([A-Z])/g, " $1"),
              field,
            }))}
          rows={rows}
          page={page}
          totalPages={totalPages}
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

{
  /**<select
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
        </select> */
}
