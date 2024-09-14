import React, { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useTranslation } from "react-i18next";
import "../Admin_Pages.css";
import Header from "../AdminCommonComponents/Header";
import EditCourseForm from "../../../components/EditCourseForm/EditCourseForm";

import { text } from "@fortawesome/fontawesome-svg-core";

let render_count = 0;

const STUDIENGANGSVERWALTUNG = () => {
  render_count++;
  const { t } = useTranslation();
  const [openForm, setOpenForm] = useState(false); // State to control form modal
  const [selectedCourse, setSelectedCourse] = useState(null); // State for the selected course to edit
  const [courses, setCourses] = useState([
    {
      name: "FinTaxAcc",
      semester: "WiSe 2023",
      plannedLaunch: "01-10-2024",
      plannedEnd: "20-05-2024",
    },
    {
      name: "MathEcoStat",
      semester: "WiSe 2023",
      plannedLaunch: "15-09-2024",
      plannedEnd: "10-06-2025",
    },
    {
      name: "Course Reg Form",
      semester: "WiSe 2023",
      plannedLaunch: "01-08-2024",
      plannedEnd: "30-04-2025",
    },
  ]);

  const [newCourseName, setNewCourseName] = useState("");

  const handleStatusClick = (courseName) => {
    alert(`Status clicked for: ${courseName}`);
  };

  const handleFormClick = (courseName) => {
    const course = courses.find((c) => c.name === courseName);
    setSelectedCourse(course);
    setOpenForm(true);
  };

  const handleCloseForm = () => {
    setOpenForm(false);
  };

  const handleDeleteRow = (courseName) => {
    setCourses(courses.filter((course) => course.name !== courseName));
  };

  const handleSaveFormData = (updatedCourse) => {
    setCourses((prevCourses) =>
      prevCourses.map((course) =>
        course.name === selectedCourse.name
          ? { ...course, ...updatedCourse }
          : course
      )
    );
    setOpenForm(false);
  };

  const handleNavigation = (url) => {
    window.location.href = url;
  };

  const handleCreateCourse = () => {
    if (newCourseName.trim()) {
      setCourses([
        ...courses,
        {
          name: newCourseName,
          semester: "WiSe 2023",
          plannedLaunch: "01-10-2024",
          plannedEnd: "20-05-2024",
        },
      ]);
      setNewCourseName("");
    }
  };

  function createCourseDetail(
    name,
    semester,
    plannedLaunch,
    plannedEnd,
    features
  ) {
    return { name, semester, plannedLaunch, plannedEnd, features };
  }

  const rows = courses.map((course) =>
    createCourseDetail(
      course.name,
      course.semester,
      course.plannedLaunch,
      course.plannedEnd,
      <div className="feature-elements-container">
        <button
          onClick={() => handleStatusClick(course.name)}
          className="course-manage-btn"
        >
          <i className="fas fa-question fa-lg"></i>
        </button>
        <button
          onClick={() => handleFormClick(course.name)}
          className="course-manage-btn course-manage-btn-info"
        >
          <i className="fas fa-calendar fa-lg"></i>
        </button>
        <button
          onClick={() => handleNavigation("/page1")}
          className="course-manage-btn course-manage-btn-primary "
        >
          <i className="fas fa-list fa-lg"></i>
        </button>
        <button
          onClick={() => handleNavigation("/page2")}
          className="course-manage-btn course-manage-btn-primary"
        >
          <i className="fas fa-file fa-lg"></i>
        </button>
        <button
          onClick={() => handleNavigation("/page3")}
          className="course-manage-btn course-manage-btn-primary"
        >
          <i className="fas fa-graduation-cap fa-lg"></i>
        </button>
        <button
          onClick={() => handleDeleteRow(course.name)}
          className="course-manage-btn course-manage-btn-danger"
        >
          <i className="fas fa-folder fa-lg"></i>
        </button>
      </div>
    )
  );

  return (
    <div>
      <h1>render count: {render_count}</h1>
      <Header
        headerDescription="Administration of study program in the applicant portal"
        buttons={[
          {
            text: "Create",
            onClick: handleCreateCourse,
          },
          {
            text: "Archive",
            bgColor: "#337AB7",
          },
        ]}
      >
        <input
          value={newCourseName}
          onChange={(e) => setNewCourseName(e.target.value)}
          className="dynamic-input-element"
          style={{ width: "100%", minWidth: "300px" }}
        ></input>
      </Header>
      <div
        style={{
          marginTop: "50px",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ width: "1500px" }}>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="subject details table">
              <TableHead>
                <TableRow>
                  <TableCell style={{ fontWeight: "bold", fontSize: "18px" }}>
                    {t("Name of the course")}
                  </TableCell>
                  <TableCell
                    align="center"
                    style={{ fontWeight: "bold", fontSize: "18px" }}
                  >
                    {t("About the semester")}
                  </TableCell>
                  <TableCell
                    align="center"
                    style={{ fontWeight: "bold", fontSize: "18px" }}
                  >
                    {t("Planned launch")}
                  </TableCell>
                  <TableCell
                    align="center"
                    style={{ fontWeight: "bold", fontSize: "18px" }}
                  >
                    {t("Planned end")}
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
                {rows.map((row) => (
                  <TableRow
                    key={row.name}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell style={{ fontSize: "18px" }}>
                      {row.name}
                    </TableCell>
                    <TableCell align="center" style={{ fontSize: "18px" }}>
                      {row.semester}
                    </TableCell>
                    <TableCell align="center" style={{ fontSize: "18px" }}>
                      {row.plannedLaunch}
                    </TableCell>
                    <TableCell align="center" style={{ fontSize: "18px" }}>
                      {row.plannedEnd}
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

      {/* Modal for Editing Course */}
      <EditCourseForm
        open={openForm}
        onClose={handleCloseForm} // Close form modal
        selectedCourse={selectedCourse} // Pass the selected course to edit
        onSave={handleSaveFormData} // Handle saving the updated course data
      />
    </div>
  );
};

export default STUDIENGANGSVERWALTUNG;
