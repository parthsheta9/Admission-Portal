import React, { useState } from "react";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import Header from "../AdminCommonComponents/Header";
import EnterModule from "../Moduledatenbank/EnterModule";

const NACKRÜCKVERFAHREN = () => {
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

  const handleCheckboxChange = () => {};

  // Initial rows data
  const [moduleDatabankRow, setModuleDatabankRow] = useState([
    {
      status: "No",
      university: "University of Example",
      moduleName: "Physics 1",
      acceptedFor: "Engineering",
      credits: "5",
      level: "Medium",
      lastUpdated: "01.07.2000",
    },
    {
      status: "Yes",
      university: "University of Example 2",
      moduleName: "Math 1",
      acceptedFor: "Science",
      credits: "6",
      level: "High",
      lastUpdated: "02.07.2000",
    },
    // More rows...
  ]);

  const totalPages = Math.ceil(moduleDatabankRow.length / rowsPerPage);
  const paginatedRows = moduleDatabankRow.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );
  const [openForm, setOpenForm] = useState(false);
  const columns = [
    { label: "Status", field: "status" },
    { label: "University", field: "university" },
    { label: "Module Name", field: "moduleName" },
    { label: "Accepted For", field: "acceptedFor" },
    { label: "Credits", field: "credits" },
    { label: "Level", field: "level" },
    { label: "Last Updated", field: "lastUpdated" },
    { label: "Features", field: "features" }, // The buttons column
  ];
  const handleEnterModule = () => {
    setOpenForm(true);
  };

  // Pagination handlers
  const handleFirstPage = () => setPage(0);
  const handleLastPage = () => setPage(totalPages - 1);
  const handlePreviousPage = () => setPage((prev) => Math.max(prev - 1, 0));
  const handleNextPage = () =>
    setPage((prev) => Math.min(prev + 1, totalPages - 1));
  const handlePageClick = (pageNumber) => {
    setPage(pageNumber);
  };

  // Delete row handler
  const handleDeleteRow = (index) => {
    const updatedRows = moduleDatabankRow.filter(
      (_, rowIndex) => rowIndex !== index
    );
    setModuleDatabankRow(updatedRows); // Update state with the filtered rows
  };

  // Adding buttons to each row
  const rowsWithFeatures = paginatedRows.map((row, index) => ({
    ...row,
    features: (
      <div className="feature-elements-container">
        <button
          className="course-manage-btn"
          onClick={() => console.log("Edit course at index", index)}
          style={{ background: "#337AB7" }}
        >
          <i style={{ color: "#fff" }} className="fas fa-pencil fa-lg"></i>
        </button>
        <button
          onClick={() => handleDeleteRow(index + page * rowsPerPage)} // Adjust the index for pagination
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
                class="btn btn-secondary dropdown-toggle"
                type="button"
                id="dropdownMenuButton"
                data-bs-toggle="dropdown"
                onClick={() => setShowDropdown(!showDropdown)}
                aria-expanded="false"
                style={{ width: "45px", borderColor: "grey", height: "44px" }}
              >
                <i class="fas fa-caret-down fa-lg"></i>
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
                        {key.charAt(0).toUpperCase() + key.slice(1)}
                      </label>
                    </div>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div>
            <DynamicTable
              columns={columns}
              rows={rowsWithFeatures} // Send the updated rows with buttons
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
        <div style={{ width: "100%", height: "200px" }}></div>
        <EnterModule
          open={openForm}
          onClose={handleCloseForm} // Close form modal
          selectedCourse={selectedCourse} // Pass the selected course to edit
          onSave={handleSaveFormData} // Handle saving the updated course data
        />
      </div>
    </div>
  );
};

export default NACKRÜCKVERFAHREN;
