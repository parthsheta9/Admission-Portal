import React, { useState, useEffect } from "react";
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
import EditCourseForm from "./EditCourseForm";
import { Link } from "react-router-dom";
import ModuleRequirements from "./ModuleRequirements";

let render_count = 0;

const mockBackendData = [
  {
    id: 1,
    name_de: "Finanzen, Rechnungswesen und Steuern",
    name_en: "Finance, accounting and taxes",
    application_forms: {
      semester: "WiSe 24/25",
      program: "Finanzen, Rechnungswesen und Steuern",
      form_start: "2023-09-01T00:00:00Z",
      form_end: "2023-12-31T23:59:59Z",
      active: true,
      archived: false,
    },
    moduleRequirements: [],
  },
  {
    id: 2,
    name_de: "MathEcoStat",
    name_en: "Math, Economics, and Statistics",
    application_forms: {
      semester: "WiSe 23/24",
      program: "MathEcoStat",
      form_start: "2023-09-01T00:00:00Z",
      form_end: "2023-12-31T23:59:59Z",
      active: true,
      archived: false,
    },
    moduleRequirements: [],
  },
  {
    id: 3,
    name_de: "Course Reg Form",
    name_en: "Course Registration Form",
    application_forms: {
      semester: "WiSe 23/24",
      program: "Course Reg Form",
      form_start: "2023-09-01T00:00:00Z",
      form_end: "2023-12-31T23:59:59Z",
      active: true,
      archived: false,
    },
    moduleRequirements: [],
  },
  {
    id: 4,
    name_de: "Archived Course",
    name_en: "Archived Course",
    application_forms: {
      semester: "WiSe 22/23",
      program: "Archived Course",
      form_start: "2023-01-08T00:00:00Z",
      form_end: "2023-04-30T23:59:59Z",
      active: false,
      archived: true,
    },
    moduleRequirements: [],
  },
];

const STUDIENGANGSVERWALTUNG = () => {
  render_count++;
  const { t } = useTranslation();
  const [editCourseForm, seteditCourseFrom] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showArchived, setShowArchived] = useState(false);
  const [newCourseName, setNewCourseName] = useState("");
  const [courses, setCourses] = useState([]);
  const [moduleRequirementsVisible, setModuleRequirementsVisible] =
    useState(false);

  useEffect(() => {
    const fetchData = async () => {
      // Replace this logic with API call when backend is ready
      const data = await new Promise((resolve) =>
        setTimeout(() => resolve(mockBackendData), 500)
      );
      setCourses(data);
    };

    fetchData();
  }, []);

  const handleStatusClick = (courseName) => {
    console.log(courseName);
  };

  const handleFormClick = (courseName) => {
    const course = courses.find(
      (c) => c.application_forms.program === courseName
    );
    setSelectedCourse(course);
    seteditCourseFrom(true);
  };

  const handleCloseForm = () => {
    seteditCourseFrom(false);
  };

  const handleDeleteRow = (courseName) => {
    setCourses(
      courses.filter(
        (course) => course.application_forms.program !== courseName
      )
    );
  };

  const handleSaveFormData = (updatedCourse) => {
    setCourses((prevCourses) =>
      prevCourses.map((course) =>
        course.id === updatedCourse.id
          ? {
              ...course,
              application_forms: { ...updatedCourse.application_forms },
            }
          : course
      )
    );
    seteditCourseFrom(false);
  };

  const handleCreateCourse = () => {
    if (newCourseName.trim()) {
      const newCourse = {
        id: Date.now(),
        name_de: newCourseName,
        name_en: newCourseName,
        application_forms: {
          semester: "WiSe 24/25",
          program: newCourseName,
          form_start: "2023-10-01T00:00:00Z",
          form_end: "2024-05-20T23:59:59Z",
          active: true,
          archived: false,
        },
        moduleRequirements: [],
      };

      setCourses((prevCourses) => [...prevCourses, newCourse]);
      setNewCourseName("");
      setSelectedCourse(newCourse);
      seteditCourseFrom(true);
    }
  };

  const handleToggleArchivedView = () => {
    setShowArchived((prev) => !prev);
  };

  const handleModuleRequirementsClick = (courseId) => {
    const course = courses.find((c) => c.id === courseId);
    setSelectedCourse(course);
    setModuleRequirementsVisible(true);
  };

  const handleCloseModuleRequirements = () => {
    setModuleRequirementsVisible(false);
    setSelectedCourse(null);
  };

  const handleSaveModuleRequirements = (courseId, updatedRequirements) => {
    setCourses((prevCourses) =>
      prevCourses.map((course) =>
        course.id === courseId
          ? { ...course, moduleRequirements: updatedRequirements }
          : course
      )
    );
    setModuleRequirementsVisible(false);
  };

  const handleReactivateCourse = (courseName) => {
    setCourses((prevCourses) =>
      prevCourses.map((course) =>
        course.application_forms.program === courseName
          ? {
              ...course,
              application_forms: {
                ...course.application_forms,
                active: true,
                archived: false,
              },
            }
          : course
      )
    );
  };

  const filteredCourses = showArchived
    ? courses.filter((course) => course.application_forms.archived)
    : courses.filter((course) => course.application_forms.active);

  const rows = filteredCourses.map((course) => ({
    program: course.application_forms.program,
    semester: course.application_forms.semester,
    form_start: course.application_forms.form_start,
    form_end: course.application_forms.form_end,
    features: showArchived ? (
      <button
        onClick={() => handleReactivateCourse(course.application_forms.program)}
        className="course-manage-btn course-manage-btn-primary"
        style={{
          background: "#5CB85C",
          width: "150px",
          borderColor: "#5CB85C",
          fontSize: "17px",
        }}
      >
        Reactivate {""} {""}
        <i className="fas fa-cloud-upload fa-lg"></i>
      </button>
    ) : (
      <div className="feature-elements-container">
        <Link>
          <button
            onClick={() => handleStatusClick(course.application_forms.program)}
            className="course-manage-btn"
          >
            <i className="fas fa-question fa-lg"></i>
          </button>
        </Link>

        <Link>
          <button
            onClick={() => handleFormClick(course.application_forms.program)}
            className="course-manage-btn course-manage-btn-info"
          >
            <i className="fas fa-calendar fa-lg"></i>
          </button>
        </Link>
        <Link
          to={{
            pathname: `/Studiengangsverwaltung/module-requirements`,
            state: { courseId: course.id }, // Pass courseId through state
          }}
        >
          <button className="course-manage-btn course-manage-btn-primary ">
            <i className="fas fa-list fa-lg"></i>
          </button>
        </Link>
        <Link to="/Studiengangsverwaltung/document-requirements">
          <button className="course-manage-btn course-manage-btn-primary">
            <i className="fas fa-file fa-lg"></i>
          </button>
        </Link>

        <Link to="/Studiengangsverwaltung/double-degree-requirements">
          <button className="course-manage-btn course-manage-btn-primary">
            <i className="fas fa-graduation-cap fa-lg"></i>
          </button>
        </Link>

        <button
          onClick={() => handleDeleteRow(course.application_forms.program)}
          className="course-manage-btn course-manage-btn-danger"
        >
          <i className="fas fa-trash fa-lg"></i>
        </button>
      </div>
    ),
  }));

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
            text: showArchived ? "Back" : "Archive",
            bgColor: "#337AB7",
            onClick: handleToggleArchivedView,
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
                    key={row.program}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell style={{ fontSize: "18px" }}>
                      {row.program}
                    </TableCell>
                    <TableCell align="center" style={{ fontSize: "18px" }}>
                      {row.semester}
                    </TableCell>
                    <TableCell align="center" style={{ fontSize: "18px" }}>
                      {row.form_start}
                    </TableCell>
                    <TableCell align="center" style={{ fontSize: "18px" }}>
                      {row.form_end}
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

      <div>
        <EditCourseForm
          open={editCourseForm}
          onClose={handleCloseForm}
          selectedCourse={selectedCourse}
          onSave={handleSaveFormData}
        />
      </div>
      <div>
        {moduleRequirementsVisible && selectedCourse && (
          <ModuleRequirements
            courseId={selectedCourse.id}
            initialRequirements={selectedCourse.moduleRequirements}
            onClose={handleCloseModuleRequirements}
            onSave={handleSaveModuleRequirements}
          />
        )}
      </div>
    </div>
  );
};

export default STUDIENGANGSVERWALTUNG;
