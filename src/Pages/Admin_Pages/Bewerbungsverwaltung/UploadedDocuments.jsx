import React, { useState } from "react";
import Header from "../AdminCommonComponents/Header";
import { useNavigate } from "react-router-dom";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import ButtonGroup from "./ButtonGroup";

const UploadedDocuments = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [page, setPage] = useState(0);

  const [columns, setColumns] = useState({
    document: true,
    upload_time: true,
    decisionActions: true,
    managementActions: true,
  });

  const [columnsReq, setColumnsReq] = useState({
    document: true,
    upload_time: true,
    decisionActions: true,
    managementActions: true,
  });

  // Document data
  const pending_docs = [
    {
      document: "Motivation",
      upload_time: "21-11-2022 09:36",
      decisionActions: <ButtonGroup type="decision" document="Motivation" />,
      managementActions: <ButtonGroup type="manage" document="Motivation" />,
    },
    {
      document: "CV",
      upload_time: "22-10-2024 06:45",
      decisionActions: <ButtonGroup type="decision" document="CV" />,
      managementActions: <ButtonGroup type="manage" document="CV" />,
    },
    {
      document: "Transcript",
      upload_time: "02-06-2024 19:36",
      decisionActions: <ButtonGroup type="decision" document="Transcript" />,
      managementActions: <ButtonGroup type="manage" document="Transcript" />,
    },
  ];

  const required_docs = [
    {
      document: "Degree Completion Certificate",
      upload_time: "21-11-2022 09:36",
      decisionActions: (
        <ButtonGroup type="decision" document="University Degree Certificate" />
      ),
      managementActions: (
        <ButtonGroup type="manage" document="University Degree Certificate" />
      ),
    },
    {
      document: "Module descriptions",
      upload_time: "22-10-2024 06:45",
      decisionActions: (
        <ButtonGroup type="decision" document="Module Descriptions" />
      ),
      managementActions: (
        <ButtonGroup type="manage" document="Module Descriptions" />
      ),
    },
    {
      document: "Training Certificate",
      upload_time: "02-06-2024 19:36",
      decisionActions: (
        <ButtonGroup type="decision" document="Training Certificate" />
      ),
      managementActions: (
        <ButtonGroup type="manage" document="Training Certificate" />
      ),
    },
  ];

  const handleCheckboxChange = (column) => {
    setColumns((prev) => ({ ...prev, [column]: !prev[column] }));
  };

  const handleCheckboxChangeReq = (column) => {
    setColumnsReq((prev) => ({ ...prev, [column]: !prev[column] }));
  };

  const handleBack = () => {
    navigate("/faculty/Bewerbungsverwaltung");
  };

  return (
    <div>
      <Header headerDescription="Viewing the uploaded documents by Lennard Wigbers" />
      <div
        style={{
          maxWidth: "1250px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <p
          style={{
            textAlign: "center",
            color: "#31708f",
            fontWeight: "bold",
            marginTop: "50px",
          }}
        >
          Documents pending review (general) by Lennard Wigbers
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
              label: field.replace(/([A-Z])/g, " "),
              field,
            }))}
          rows={pending_docs}
          tableWidth="1500px"
          page={page}
          sortable={true}
        />
      </div>

      <div
        style={{
          maxWidth: "1250px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: "50px",
        }}
      >
        <p
          style={{
            textAlign: "center",
            color: "#31708f",
            fontWeight: "bold",
            marginTop: "60px",
          }}
        >
          Documents required depending on the entries in the application form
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
                {Object.keys(columnsReq).map((key) => (
                  <div key={key}>
                    <label>
                      <input
                        type="checkbox"
                        checked={columnsReq[key]}
                        onChange={() => handleCheckboxChangeReq(key)}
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
        <div style={{ marginBottom: "200px" }}>
          <DynamicTable
            columns={Object.entries(columnsReq)
              .filter(([, isVisible]) => isVisible)
              .map(([field]) => ({
                label: field.replace(/([A-Z])/g, " "),
                field,
              }))}
            tableWidth="1500px"
            rows={required_docs}
            page={page}
            sortable={true}
          />
        </div>
      </div>
    </div>
  );
};

export default UploadedDocuments;
