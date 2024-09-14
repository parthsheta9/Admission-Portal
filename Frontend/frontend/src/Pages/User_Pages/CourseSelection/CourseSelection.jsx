import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import "./CourseSelection.css";
import { Link } from "react-router-dom";
import HeaderPage from "../Courses/CommonComponents/HeaderPage";
import { useTranslation } from "react-i18next";
import { useCommonFormContext } from "../../../contexts/CommonFormContext";

function createCourseInfo(masterProgramName, term, application, status) {
  return { masterProgramName, term, application, status };
}

const CourseSelection = () => {
  const { changeLanguage } = useCommonFormContext();
  const { t, i18n } = useTranslation();

  const rows = [
    createCourseInfo(
      t("FINANCE_ACCOUNTING_AND_TAXES"),
      "WiSe 2023",

      <div className="apply-btn-container">
        <Link to="/FinTaxAcc" className="apply-btn">
          {t("APPLY")}
        </Link>
      </div>,
      24
    ),
    createCourseInfo(
      t("MATH_ECO_STAT"),
      "WiSe 2023",
      <div className="apply-btn-container">
        <Link to="/MathEcoStat" className="apply-btn">
          {t("APPLY")}
        </Link>
      </div>,
      37
    ),
    createCourseInfo(
      "Course Reg Form",
      "WiSe 2023",
      <div className="apply-btn-container">
        <Link to="/CourseRegForm" className="apply-btn">
          {t("APPLY")}
        </Link>
      </div>,
      24
    ),
  ];

  const handleDeleteProfile = () => {
    //  delete logic
    alert("Profile deleted!");
    //  redirect or perform other actions after deleting
  };

  const handleLogout = () => {
    alert("Logged out successfully!");
  };

  const elements = [
    <Link to="/edit-profile" className="nav-element">
      <p style={{ textTransform: "uppercase" }}>{t("EDIT PROFILE")}</p>
    </Link>,

    <a type="button" onClick={handleDeleteProfile} className="nav-element">
      <p style={{ textTransform: "uppercase" }}>{t("DELETE PROFILE")}</p>
    </a>,
    <a type="button" onClick={handleLogout} className="nav-element">
      LOGOUT
    </a>,
  ];

  return (
    <div>
      <div>
        <div>
          <HeaderPage centerElements={elements} />
        </div>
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
                        {t("MASTER_STUDY")}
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
                        {t("APPLICATION")}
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
                        {t("STATUS")}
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
