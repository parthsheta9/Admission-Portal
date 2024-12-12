// CourseSelection.js

import React, { useEffect, useState } from "react";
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

const CourseSelection = () => {
  const { t } = useTranslation();

  // Initialize useState with the data structure you provided
  const [courses, setCourses] = useState([
    {
      id: 1,
      name_de: "Finance",
      name_en: "Finance",
      term: "WiSe 24/25",
      status: "Active",
    },
    {
      id: 2,
      name_de: "Mathematik",
      name_en: "Maths",
      term: "SoSe 24/25",
      status: "Active",
    },
  ]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        // Uncomment when backend is available
        // const response = await fetch('/api/courses');
        // const data = await response.json();
        // setCourses(data);
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchCourses();
  }, []);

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
                    {courses.map((course) => (
                      <TableRow
                        key={course.id}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                        }}
                      >
                        <TableCell
                          style={{ fontSize: "18px" }}
                          component="th"
                          scope="row"
                        >
                          {course.name_en}
                        </TableCell>
                        <TableCell
                          style={{ textAlign: "center", fontSize: "18px" }}
                          align="right"
                        >
                          {course.term}
                        </TableCell>
                        <TableCell style={{ fontSize: "18px" }} align="right">
                          <div className="apply-btn-container">
                            <Link to={`/course/page1`} className="apply-btn">
                              {t("APPLY")}
                            </Link>
                          </div>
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
