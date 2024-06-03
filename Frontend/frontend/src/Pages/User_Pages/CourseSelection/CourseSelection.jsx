import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import "./CourseSelection.css";
import {  Link } from "react-router-dom";
import GermanLogo from "../../../Resources/ger.png";
import EnglishLogo from "../../../Resources/gb.png";


function createCourseInfo(masterProgramName, term, application, status) {
  return { masterProgramName, term, application, status };
}

const rows = [
  createCourseInfo(
    "Finance, Accounting, and Taxes",
    "WiSe 2023",

    <div className="apply-btn-container">
      <Link to="/FinTaxAcc" className="apply-btn">
        Apply
      </Link>
    </div>,
    24
  ),
  createCourseInfo(
    "Testing",
    "WiSe 2023",
    <div className="apply-btn-container">
      <Link to="/MathEcoStat" className="apply-btn">
        Apply
      </Link>
    </div>,
    37
  ),
  createCourseInfo(
    "TestMasterJuly2023",
    "WiSe 2023",
    <div className="apply-btn-container">
      <Link to="/CourseRegForm" className="apply-btn">
        Apply
      </Link>
    </div>,
    24
  ),
];
const CourseSelection = () => {
  const handleDeleteProfile = () => {
    //  delete logic
    alert("Profile deleted!");
    //  redirect or perform other actions after deleting
  };

  const handleLogout = () => {
    alert("Logged out successfully!");
  };
  return (
    <div>
      <div>
        <nav>
          <div className="header-text ">
            <div className="info-text nav-course-selection">
              <div>
                <img className="languange-option" src={GermanLogo} />
              </div>
              <div>
                <img className="languange-option" src={EnglishLogo} />
              </div>
              <Link to="/edit-profile" className="nav-element">
                EDIT PROFILE
              </Link>
              <a
                type="button"
                onClick={handleDeleteProfile}
                className="nav-element"
              >
                DELETE PROFILE
              </a>
              <a type="button" onClick={handleLogout} className="nav-element">
                LOGOUT
              </a>
            </div>
          </div>
        </nav>
        <div style={{ marginTop: "50px" }}>
          <div className="course-table">
            <div className="table">
              <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                  <TableHead>
                    <TableRow>
                      <TableCell
                        className="table-metadata"
                        style={{
                          fontWeight: "bold",
                          fontSize: "18px",
                        }}
                      >
                        Master's degree program
                      </TableCell>

                      <TableCell
                        align="right"
                        className="table-metadata"
                        style={{
                          fontWeight: "bold",
                          textAlign: "center",
                          fontSize: "18px",
                        }}
                      >
                        Term
                      </TableCell>

                      <TableCell
                        align="right"
                        className="table-metadata"
                        style={{
                          fontWeight: "bold",
                          textAlign: "center",
                          fontSize: "18px",
                        }}
                      >
                        Application
                      </TableCell>

                      <TableCell
                        align="right"
                        className="table-metadata"
                        style={{
                          fontWeight: "bold",
                          textAlign: "center",
                          fontSize: "18px",
                        }}
                      >
                        Status of application
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {rows.map((row) => (
                      <TableRow
                        key={row.masterProgramName}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                        }}
                      >
                        <TableCell
                          style={{ fontSize: "18px" }}
                          component="th"
                          scope="row"
                        >
                          {row.masterProgramName}
                        </TableCell>
                        <TableCell
                          style={{ textAlign: "center", fontSize: "18px" }}
                          align="right"
                        >
                          {row.term}
                        </TableCell>
                        <TableCell style={{ fontSize: "18px" }} align="right">
                          {row.application}
                        </TableCell>
                        <TableCell
                          className="statusApplication-btn"
                          style={{ textAlign: "center", fontSize: "18px" }}
                          align="right"
                        >
                          <button className="glyphicon">?</button>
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

export default CourseSelection;
