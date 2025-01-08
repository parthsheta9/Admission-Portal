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
import { getPrograms } from "../../../components/Apis/User_Apis/Course_Apis";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const CourseSelection = () => {
  const { t } = useTranslation();

  const applicant_id = "97fe7352-3933-4d87-abbb-31d09cc3d4a3";
  const {
    data: getProgramsDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["getProgramsData"],
    queryFn: () => getPrograms(),
    enabled: Boolean(),
  });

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
    if (getProgramsDataResponse?.data) {
      console.log(getProgramsDataResponse?.data);
    }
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
      <p
        style={{
          textTransform: "uppercase",
          fontSize: "27px",
          fontWeight: "bold",
        }}
      >
        {t("EDIT PROFILE")}
      </p>
    </Link>,

    <a type="button" onClick={handleDeleteProfile} className="nav-element">
      <p
        style={{
          textTransform: "uppercase",
          fontSize: "27px",
          fontWeight: "bold",
        }}
      >
        {t("DELETE PROFILE")}
      </p>
    </a>,
    <a
      type="button"
      onClick={handleLogout}
      className="nav-element"
      style={{ fontSize: "27px", fontWeight: "bold" }}
    >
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
                    <TableRow
                      style={{
                        border: "2px solid #D3D3D3",
                        padding: "10px",
                        height: "85px",
                        borderRadius: "4px",
                      }}
                    >
                      <TableCell
                        className="table-metadata"
                        style={{
                          fontWeight: "bold",
                          fontSize: "22px",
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
                          fontSize: "22px",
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
                          fontSize: "22px",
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
                          fontSize: "22px",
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
                        style={{
                          border: "2px solid #D3D3D3",
                          backgroundColor: "#eeeeee",
                          padding: "10px",
                          height: "85px",
                        }}
                      >
                        <TableCell
                          style={{ fontSize: "22px" }}
                          component="th"
                          scope="row"
                        >
                          {course.name_en}
                        </TableCell>
                        <TableCell
                          style={{ textAlign: "center", fontSize: "22px" }}
                          align="right"
                        >
                          {course.term}
                        </TableCell>
                        <TableCell style={{ fontSize: "18px" }} align="right">
                          <div className="apply-btn-container">
                            <Link
                              to={`/course/App_page1`}
                              className="apply-btn"
                            >
                              {t("APPLY")}
                            </Link>
                          </div>
                        </TableCell>
                        <TableCell
                          className="statusApplication-btn"
                          style={{ textAlign: "center", fontSize: "22px" }}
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
