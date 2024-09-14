import React, { useState } from "react";
import Header from "../AdminCommonComponents/Header";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useTranslation } from "react-i18next";

const MODULDATENBANK = () => {
  const { t } = useTranslation();
  const [moduleName, setModuleName] = useState("");
  const [moduleCategory, setModuleCategory] = useState(
    "Please select the study program"
  );

  const handleEnterModule = () => {
    console.log("Module saved:", moduleName, moduleCategory);
  };

  const [moduleDatabankRow, setModuleDatabankRow] = useState([
    {
      status: "Yes",
      university: "University of Kassel",
      moduleName: "Math 4",
      acceptedFor: "Business Informatics",
      credits: "6",
      level: "High",
      lastUpdated: "12.06.1999",
    },
  ]);

  function createModuleDatabankDetail(
    status,
    university,
    moduleName,
    acceptedFor,
    credits,
    level,
    lastUpdated,
    features
  ) {
    return {
      status,
      university,
      moduleName,
      acceptedFor,
      credits,
      level,
      lastUpdated,
      features,
    };
  }
  const handleDeleteRow = (id) => {
    const updatedModules = moduleDatabankRow.filter((_, i) => i !== id);
    setModuleDatabankRow(updatedModules);
  };

  const rows = moduleDatabankRow.map((module, id) =>
    createModuleDatabankDetail(
      module.status,
      module.university,
      module.moduleName,
      module.acceptedFor,
      module.credits,
      module.level,
      module.lastUpdated,
      <div className="feature-elements-container">
        <button className="course-manage-btn" style={{ background: "#337AB7" }}>
          <i style={{ color: "#fff" }} className="fas fa-pencil fa-lg"></i>
        </button>
        <button
          onClick={() => handleDeleteRow(id)}
          className="course-manage-btn course-manage-btn-danger"
        >
          <i className="fas fa-trash fa-lg"></i>
        </button>
      </div>
    )
  );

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
            Please select the study programre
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
              marginTop: "50px",
              width: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginBottom: "20px",
              }}
            >
              <input
                className="dynamic-input-element"
                style={{ width: "400px", height: "44px" }}
              ></input>
              <button
                onClick={console.log("clicked")}
                className="course-manage-btn"
              >
                <i className="fas fa-search fa-lg"></i>
              </button>
              <button
                onClick={console.log("clicked")}
                className="course-manage-btn"
              >
                <i className="fas fa-caret-down fa-lg"></i>
              </button>
            </div>
            <div style={{ width: "1500px" }}>
              <TableContainer component={Paper}>
                <Table
                  sx={{ minWidth: 650 }}
                  aria-label="subject details table"
                >
                  <TableHead>
                    <TableRow>
                      <TableCell
                        style={{ fontWeight: "bold", fontSize: "18px" }}
                      >
                        {t("Status")}
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{ fontWeight: "bold", fontSize: "18px" }}
                      >
                        {t("University")}
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{ fontWeight: "bold", fontSize: "18px" }}
                      >
                        {t("Module Name")}
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{ fontWeight: "bold", fontSize: "18px" }}
                      >
                        {t("Accepted For")}
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{ fontWeight: "bold", fontSize: "18px" }}
                      >
                        {t("Credits")}
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{ fontWeight: "bold", fontSize: "18px" }}
                      >
                        {t("level")}
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{ fontWeight: "bold", fontSize: "18px" }}
                      >
                        {t("Last Updated")}
                      </TableCell>
                      <TableCell
                        align="center"
                        style={{ fontWeight: "bold", fontSize: "18px" }}
                      >
                        {t("Features")}
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {rows.map((row, index) => (
                      <TableRow
                        key={index}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                        }}
                      >
                        <TableCell style={{ fontSize: "18px" }}>
                          {row.status}
                        </TableCell>
                        <TableCell align="center" style={{ fontSize: "18px" }}>
                          {row.university}
                        </TableCell>
                        <TableCell align="center" style={{ fontSize: "18px" }}>
                          {row.moduleName}
                        </TableCell>
                        <TableCell align="center" style={{ fontSize: "18px" }}>
                          {row.acceptedFor}
                        </TableCell>
                        <TableCell align="center" style={{ fontSize: "18px" }}>
                          {row.credits}
                        </TableCell>
                        <TableCell align="center" style={{ fontSize: "18px" }}>
                          {row.level}
                        </TableCell>
                        <TableCell align="center" style={{ fontSize: "18px" }}>
                          {row.lastUpdated}
                        </TableCell>
                        <TableCell align="center" style={{ fontSize: "18px" }}>
                          {row.features}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MODULDATENBANK;

{
  /** <input
          value={moduleName}
          onChange={(e) => setModuleName(e.target.value)}
          className="dynamic-input-element"
          style={{ width: "100%", minWidth: "300px" }}
        /> */
}
