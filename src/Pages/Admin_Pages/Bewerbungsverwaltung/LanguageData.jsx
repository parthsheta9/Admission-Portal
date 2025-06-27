import React, { useState } from "react";
import Header from "../AdminCommonComponents/Header";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import { useNavigate } from "react-router-dom";
import CreditsTable from "./CreditsTable";

const LanguageData = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [showDropdown, setShowDropdown] = useState(false);

  const [columns, setColumns] = useState({
    Sprach: true,
    Sprachniveau: true,
    Nachweis: true,
    Funktionen: true,
  });

  const rows = [
    {
      Sprach: "English",
      Sprachniveau: "C1",
      Nachweis: "IELTS Certificate",
      Funktionen: "Sprach Zertificate",
    },
    {
      Sprach: "Deutsch",
      Sprachniveau: "B2",
      Nachweis: "Goethe Zertifikate",
      Funktionen: "Sprach Zertificate",
    },
    {
      Sprach: "Gujarati",
      Sprachniveau: "Mother Tongue",
      Nachweis: "Mother Tongue",
      Funktionen: "Mother Tongue",
    },
    {
      Sprach: "English",
      Sprachniveau: "C1",
      Nachweis: "IELTS Certificate",
      Funktionen: "Sprach Zertificate",
    },
    {
      Sprach: "Deutsch",
      Sprachniveau: "B2",
      Nachweis: "Goethe Zertifikate",
      Funktionen: "Sprach Zertificate",
    },
    {
      Sprach: "Gujarati",
      Sprachniveau: "Mother Tongue",
      Nachweis: "Mother Tongue",
      Funktionen: "Mother Tongue",
    },
    {
      Sprach: "English",
      Sprachniveau: "C1",
      Nachweis: "IELTS Certificate",
      Funktionen: "Sprach Zertificate",
    },
    {
      Sprach: "Deutsch",
      Sprachniveau: "B2",
      Nachweis: "Goethe Zertifikate",
      Funktionen: "Sprach Zertificate",
    },
    {
      Sprach: "Gujarati",
      Sprachniveau: "Mother Tongue",
      Nachweis: "Mother Tongue",
      Funktionen: "Mother Tongue",
    },
    {
      Sprach: "English",
      Sprachniveau: "C1",
      Nachweis: "IELTS Certificate",
      Funktionen: "Sprach Zertificate",
    },
    {
      Sprach: "Deutsch",
      Sprachniveau: "B2",
      Nachweis: "Goethe Zertifikate",
      Funktionen: "Sprach Zertificate",
    },
    {
      Sprach: "Gujarati",
      Sprachniveau: "Mother Tongue",
      Nachweis: "Mother Tongue",
      Funktionen: "Mother Tongue",
    },
  ];

  const handleCheckboxChange = (column) => {
    setColumns((prev) => ({ ...prev, [column]: !prev[column] }));
  };

  const handleBackBewerbung = () => {
    navigate("/faculty/Bewerbungsverwaltung");
  };

  const handleBack = () => {
    navigate("/faculty");
  };

  return (
    <div>
      <div>
        <Header
          headerDescription="View of module and language information"
          buttons={[
            {
              text: "Zurück",
              onClick: handleBack,
              type: "button",
              bgColor: "#337AB7",
              style: { width: "120px", fontSize: "22px" },
            },
            {
              text: "Gesamtübersicht",
              onClick: handleBackBewerbung,
              type: "button",
              style: { width: "210px", fontSize: "22px", marginLeft: "10px" },
            },
          ]}
        ></Header>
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
          tableWidth="1500px"
          sortable={true}
        />
      </div>
      <div style={{ height: "200px" }}></div>
    </div>
  );
};

export default LanguageData;
