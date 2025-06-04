import React, { useState } from "react";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import Header from "../AdminCommonComponents/Header";
import EnterModule from "../Moduledatenbank/EnterModule";

const MODULDATENBANK = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;
  const handleCloseForm = () => {
    setOpenForm(false);
  };
  const [selectedCourse, setSelectedCourse] = useState(null);
  const handleSaveFormData = () => {
    setOpenForm(false);
  };

  const [showDropdown, setShowDropdown] = useState(false);
  const [moduleCategory, setModuleCategory] = useState(
    "Please select the study program"
  );

  const [columnsVisibility, setColumnsVisibility] = useState({
    status: true,
    university: true,
    moduleName: true,
    acceptedFor: true,
    credits: true,
    level: true,
    lastUpdated: true,
    functions: true,
  });

  const handleCheckboxChange = (column) => {
    setColumnsVisibility((prev) => ({ ...prev, [column]: !prev[column] }));
  };

  const [moduleDatabankRow, setModuleDatabankRow] = useState([
    {
      status: "No",
      university: "University of Berlin",
      moduleName: "Physics 1",
      acceptedFor: "Engineering",
      credits: "5",
      level: "Medium",
      lastUpdated: "01.07.2000",
    },
    {
      status: "Yes",
      university: "AWTH Aachen",
      moduleName: "Math 1",
      acceptedFor: "Science",
      credits: "6",
      level: "High",
      lastUpdated: "02.07.2000",
    },
    {
      status: "No",
      university: "University of Hannover",
      moduleName: "Physics 1",
      acceptedFor: "Engineering",
      credits: "5",
      level: "Medium",
      lastUpdated: "01.07.2000",
    },
    {
      status: "Yes",
      university: "AWTH Aachen",
      moduleName: "Math 1",
      acceptedFor: "Science",
      credits: "6",
      level: "High",
      lastUpdated: "02.07.2000",
    },
    {
      status: "No",
      university: "University of Göttingen",
      moduleName: "Physics 1",
      acceptedFor: "Finanace",
      credits: "5",
      level: "High",
      lastUpdated: "01.06.2000",
    },
    {
      status: "Yes",
      university: "AWTH Aachen",
      moduleName: "Math 1",
      acceptedFor: "Science",
      credits: "6",
      level: "Low",
      lastUpdated: "02.07.2000",
    },
    {
      status: "No",
      university: "University of Kassel",
      moduleName: "Chemistry ",
      acceptedFor: "Business",
      credits: "5",
      level: "Medium",
      lastUpdated: "01.07.2000",
    },
    {
      status: "Yes",
      university: "AWTH Aachen",
      moduleName: "Math 2",
      acceptedFor: "History",
      credits: "8",
      level: "Low",
      lastUpdated: "01.07.1999",
    },
  ]);

  const totalPages = Math.ceil(moduleDatabankRow.length / rowsPerPage);
  const paginatedRows = moduleDatabankRow.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );
  const [openForm, setOpenForm] = useState(false);

  const columns = [
    { label: "Status", field: "status", visible: columnsVisibility.status },
    {
      label: "University",
      field: "university",
      visible: columnsVisibility.university,
    },
    {
      label: "Module Name",
      field: "moduleName",
      visible: columnsVisibility.moduleName,
    },
    {
      label: "Accepted For",
      field: "acceptedFor",
      visible: columnsVisibility.acceptedFor,
    },
    { label: "Credits", field: "credits", visible: columnsVisibility.credits },
    { label: "Level", field: "level", visible: columnsVisibility.level },
    {
      label: "Last Updated",
      field: "lastUpdated",
      visible: columnsVisibility.lastUpdated,
    },
    {
      label: "Functions",
      field: "functions",
      visible: columnsVisibility.functions,
    },
  ];

  const handleEnterModule = () => {
    setOpenForm(true);
  };

  const handleFirstPage = () => setPage(0);
  const handleLastPage = () => setPage(totalPages - 1);
  const handlePreviousPage = () => setPage((prev) => Math.max(prev - 1, 0));
  const handleNextPage = () =>
    setPage((prev) => Math.min(prev + 1, totalPages - 1));
  const handlePageClick = (pageNumber) => {
    setPage(pageNumber);
  };

  const handleDeleteRow = (index) => {
    const updatedRows = moduleDatabankRow.filter(
      (_, rowIndex) => rowIndex !== index
    );
    setModuleDatabankRow(updatedRows);
  };

  const rowsWithFeatures = paginatedRows.map((row, index) => ({
    ...row,
    functions: (
      <div className="feature-elements-container">
        <button
          className="course-manage-btn"
          onClick={() => console.log("Edit course at index", index)}
          style={{ background: "#337AB7" }}
        >
          <i style={{ color: "#fff" }} className="fas fa-pencil fa-lg"></i>
        </button>
        <button
          onClick={() => handleDeleteRow(index + page * rowsPerPage)}
          className="course-manage-btn course-manage-btn-danger"
        >
          <i className="fas fa-trash fa-lg"></i>
        </button>
      </div>
    ),
  }));

  return (
    <div>
      <Header
        headerDescription="Editing the module handbook in the application portal"
        buttons={[
          {
            text: "Enter Module",
            onClick: handleEnterModule,
            type: "submit",
            bgColor: "#337AB7",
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
          <option
            style={{ width: "100%" }}
            value="Please select the study program"
          >
            Please select the study program
          </option>
          <option value="FinTaxAcc">FinTaxAcc</option>
          <option value="MathEcoStat">MathEcoStat</option>
        </select>
      </Header>
      <div>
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
            Edited modules from other universities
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
            ></input>
            <button className="course-manage-btn course-manage-btn-primary">
              <i className="fas fa-search fa-lg"></i>
            </button>
            <div>
              <button
                className="btn btn-secondary dropdown-toggle"
                type="button"
                id="dropdownMenuButton"
                data-bs-toggle="dropdown"
                onClick={() => setShowDropdown(!showDropdown)}
                aria-expanded="false"
                style={{ width: "45px", borderColor: "grey", height: "44px" }}
              >
                <i className="fas fa-caret-down fa-lg"></i>
              </button>
              {showDropdown && (
                <ul className="dropdown-menu" style={{ padding: "10px" }}>
                  {columns.map((col) => (
                    <div key={col.field}>
                      <label>
                        <input
                          type="checkbox"
                          checked={columnsVisibility[col.field]}
                          onChange={() => handleCheckboxChange(col.field)}
                          style={{ margin: "5px" }}
                        />
                        {col.label}
                      </label>
                    </div>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div>
            <DynamicTable
              columns={columns.filter((col) => col.visible)}
              rows={rowsWithFeatures}
              page={page}
              totalPages={totalPages}
              tableWidth="1600px"
              handleFirstPage={handleFirstPage}
              handleLastPage={handleLastPage}
              handlePreviousPage={handlePreviousPage}
              handleNextPage={handleNextPage}
              handlePageClick={handlePageClick}
              sortable={true}
            />
          </div>
        </div>
        <div style={{ width: "100%", height: "200px" }}></div>
        <EnterModule
          open={openForm}
          onClose={handleCloseForm}
          selectedCourse={selectedCourse}
          onSave={handleSaveFormData}
        />
      </div>
    </div>
  );
};

export default MODULDATENBANK;
