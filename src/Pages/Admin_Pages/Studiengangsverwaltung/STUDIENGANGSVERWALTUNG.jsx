// STUDIENGANGSVERWALTUNG.jsx
import React, { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import "../Admin_Pages.css";
import Header from "../AdminCommonComponents/Header";
import EditCourseForm from "./EditCourseForm";
import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getCourses,
  updateCourse,
  cloneApplicationForm,
  activateApplicationForm,
} from "../../../Apis/Admin_APIs/StudiengangsVerwaltug_APIs";
import LoadingAnimation from "../../User_Pages/LoadingAnimation/LoadingAnimation";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { useStudiengangVerwaltungData } from "../../../contexts/StudiengangVerwaltungContext";
import { useToastError } from "../../../contexts/ToastErrorContext";

const STUDIENGANGSVERWALTUNG = () => {
  const queryClient = useQueryClient();
  const [editCourseForm, setEditCourseForm] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showArchived, setShowArchived] = useState(false);
  const [hoveredCourseId, setHoveredCourseId] = useState(null);
  const { semestersData } = useStudiengangVerwaltungData();
  const { showToastError, showToastSuccess } = useToastError();

  const {
    data: courseData = {},
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  const toggleActiveMutation = useMutation({
    mutationFn: activateApplicationForm,
    onSuccess: () => {
      queryClient.invalidateQueries(["courses"]);
      showToastSuccess("Status erfolgreich aktualisiert!");
    },
    onError: () => {
      showToastError("Status konnte nicht aktualisiert werden");
    },
  });

  const handleStatusClick = (formId, currentActive) => {
    const payload = { id: formId, active: !currentActive };
    toggleActiveMutation.mutate(payload);
  };

  // Save course mutation
  const saveCourseMutation = useMutation({
    mutationFn: async (updatedCourse) => {
      if (!updatedCourse) {
        console.error("updatedCourse is undefined in mutation function.");
        throw new Error("Invalid payload: updatedCourse is undefined.");
      }

      return updateCourse(updatedCourse); // Pass both courseId and updated data
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["courses"]); // Refetch courses
      showToastSuccess("DATA_SAVED");
      setEditCourseForm(false);
      setSelectedCourse(null);
    },
    onError: (error) => {
      console.error("Error updating course:", error);
      showToastError("Fehler beim Aktualisieren des Kurses");
    },
  });

  const courses = Array.isArray(courseData?.data) ? courseData?.data : [];

  // Extract unique semester__short_name values from all application forms
  const semesters = Array.from(
    new Set(
      courses.flatMap((course) =>
        course.application_forms.map((form) => form.semester__short_name),
      ),
    ),
  );

  const handleFormClick = (courseName, formId) => {
    const course = courses.find((c) => c.name_de === courseName);
    if (course) {
      const form = course.application_forms.find((f) => f.id === formId);
      if (form) {
        // Pass both course and the specific form to the EditCourseForm
        setSelectedCourse({ ...course, selectedForm: form });
        setEditCourseForm(true);
      } else {
        console.error("Form not found for course:", courseName, formId);
      }
    } else {
      console.error("Course not found:", courseName);
    }
  };

  const formatToLocalTime = (utcDate) => {
    if (!utcDate) return "";
    const date = new Date(utcDate);
    return date.toLocaleString(); // Converts to the user's local time and date format
  };

  //Closes the form
  const handleCloseForm = () => {
    setEditCourseForm(false);
    setSelectedCourse(null);
  };

  //Saving the updated fields
  const handleSaveFormData = (updatedCourse) => {
    saveCourseMutation.mutate(updatedCourse);
    setEditCourseForm(false);
    setSelectedCourse(null);
    //  update the program data in your state or make an API call
  };

  //Changing the archived status of the program
  const handleToggleArchivedView = () => {
    setShowArchived((prev) => !prev);
  };

  const handleReactivateCourse = (courseName) => {
    // Implement reactivation logic
  };
  const cloneSettingsMutation = useMutation({
    mutationFn: cloneApplicationForm,
    onSuccess: () => {
      queryClient.invalidateQueries(["courses"]);
      showToastSuccess("DATA_SAVED");
    },
    onError: (error) => {
      console.error(
        "Error cloning course settings:",
        console.error("Error cloning course settings:", {
          message: error.message,
          response: error.response?.data,
          status: error.response?.status,
          details: error.response?.data?.detail,
        }),
      );
    },
  });
  const handleCloneSettings = (formId) => {
    cloneSettingsMutation.mutate(formId);
  };

  // Filter courses based on showArchived
  const filteredCourses = showArchived
    ? courses.filter((course) =>
        course.application_forms.some((f) => f.archived),
      )
    : courses.filter((course) =>
        course.application_forms.some((f) => f.active),
      );

  /**
   * Generate table rows for each course and its application forms
   * When a form is hovered, show all forms; otherwise, show only the first form
   */
  const rows = filteredCourses.flatMap((course, courseIndex) => {
    const courseNameRow = {
      type: "course_name",
      courseId: course.id,
      name_de: course.name_de, // Keeping this as it's part of the UI
    };

    const headerRow = {
      type: "header",
      courseId: course.id,
    };

    const isHovered = hoveredCourseId === course.id;
    const formsToShow = isHovered
      ? course.application_forms
      : [course.application_forms[0]];

    const semesterRows = formsToShow.map((form) => ({
      type: "data",
      courseId: course.id,
      semester__short_name: form.semester__short_name,
      form_start: form.application_start || form.form_start,
      form_end: form.application_end || form.form_end,

      features: showArchived ? (
        <button
          onClick={() => handleReactivateCourse(course.name_de)}
          className="course-manage-btn course-manage-btn-primary"
          style={{
            background: "#5CB85C",
            width: "150px",
            borderColor: "#5CB85C",
            fontSize: "17px",
          }}
        >
          Reactivate <i className="fas fa-cloud-upload fa-lg"></i>
        </button>
      ) : (
        <div className="feature-elements-container">
          <Link>
            <button
              onClick={() => handleStatusClick(form.id, form.active)}
              className="course-manage-btn"
              disabled={toggleActiveMutation.isLoading}
              style={{ color: form.active ? "green" : "red" }}
            >
              <i
                className={`fas ${
                  form.active ? "fa-check-circle" : "fa-times-circle"
                } fa-lg`}
              ></i>
            </button>
          </Link>
          <Link>
            <button
              onClick={() => handleFormClick(course.name_de, form.id)}
              className="course-manage-btn course-manage-btn-info"
            >
              <i className="fas fa-calendar fa-lg"></i>
            </button>
          </Link>

          <Link
            to={`/faculty/Studiengangsverwaltung/module-requirements/${form.id}`}
          >
            <button className="course-manage-btn course-manage-btn-primary">
              <i className="fas fa-list fa-lg"></i>
            </button>
          </Link>

          <Link
            to={`/faculty/Studiengangsverwaltung/document-requirements/${form.id}`}
            state={{ semesters: semesters }}
          >
            <button className="course-manage-btn course-manage-btn-primary">
              <i className="fas fa-file fa-lg"></i>
            </button>
          </Link>

          <Link
            to={`/faculty/Studiengangsverwaltung/double-degree-requirements/${form.id}`}
            state={{ semesters: semesters }}
          >
            <button className="course-manage-btn course-manage-btn-primary">
              <i className="fas fa-graduation-cap fa-lg"></i>
            </button>
          </Link>
          <button
            onClick={() => handleCloneSettings(form.id)}
            className="course-manage-btn course-manage-btn-primary"
          >
            <i className="fas fa-copy fa-lg"></i>
          </button>
        </div>
      ),
    }));

    const courseRows = [courseNameRow, headerRow, ...semesterRows];

    if (courseIndex < filteredCourses.length - 1) {
      courseRows.push({ type: "spacer" });
    }

    return courseRows;
  });

  if (isLoading) {
    return (
      <div>
        <LoadingAnimation />
      </div>
    );
  }

  if (isError) {
    return <div>There is an Error</div>;
  }

  return (
    <div>
      <Header
        headerDescription="Administration der Studiengänge im Bewerberportal"
        buttons={[
          {
            text: showArchived ? "Back" : "Archive",
            bgColor: "#337AB7",
            onClick: handleToggleArchivedView,
          },
        ]}
      ></Header>

      <div style={{ height: "50px" }}></div>

      <div
        style={{
          marginTop: "50px",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ minWidth: "1200px" }}>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="course details table">
              <TableBody>
                {rows.map((row, index) => {
                  if (row.type === "course_name") {
                    return (
                      <TableRow
                        key={index}
                        onMouseEnter={() => setHoveredCourseId(row.courseId)}
                        onMouseLeave={() => setHoveredCourseId(null)}
                      >
                        <TableCell
                          colSpan={4}
                          style={{
                            fontWeight: "bold",
                            fontSize: "20px",
                            textAlign: "center",
                            backgroundColor: "#f5f5f5",
                            padding: "20px",
                          }}
                        >
                          {row.name_de}
                        </TableCell>
                      </TableRow>
                    );
                  }

                  if (row.type === "header") {
                    return (
                      <TableRow
                        key={index}
                        style={{ backgroundColor: "#ddd" }}
                        onMouseEnter={() => setHoveredCourseId(row.courseId)}
                        onMouseLeave={() => setHoveredCourseId(null)}
                      >
                        <TableCell
                          align="center"
                          style={{ fontWeight: "bold", fontSize: "18px" }}
                        >
                          Zum Semester
                        </TableCell>
                        <TableCell
                          align="center"
                          style={{ fontWeight: "bold", fontSize: "18px" }}
                        >
                          Geplanter Start:
                        </TableCell>
                        <TableCell
                          align="center"
                          style={{ fontWeight: "bold", fontSize: "18px" }}
                        >
                          Geplantes Ende:
                        </TableCell>
                        <TableCell
                          align="center"
                          style={{ fontWeight: "bold", fontSize: "18px" }}
                        >
                          Funktionen
                        </TableCell>
                      </TableRow>
                    );
                  }

                  if (row.type === "data") {
                    return (
                      <TableRow
                        key={index}
                        onMouseEnter={() => setHoveredCourseId(row.courseId)}
                        onMouseLeave={() => setHoveredCourseId(null)}
                      >
                        <TableCell align="center" style={{ fontSize: "18px" }}>
                          {row.semester__short_name}
                        </TableCell>
                        <TableCell align="center" style={{ fontSize: "18px" }}>
                          {formatToLocalTime(row.form_start)}
                        </TableCell>
                        <TableCell align="center" style={{ fontSize: "18px" }}>
                          {formatToLocalTime(row.form_end)}
                        </TableCell>

                        <TableCell align="center" style={{ fontSize: "18px" }}>
                          {row.features}
                        </TableCell>
                      </TableRow>
                    );
                  }

                  if (row.type === "spacer") {
                    return (
                      <TableRow
                        key={index}
                        onMouseLeave={() => setHoveredCourseId(null)}
                      >
                        <TableCell
                          colSpan={4}
                          style={{ height: "60px", border: "none" }}
                        ></TableCell>
                      </TableRow>
                    );
                  }

                  return null;
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      </div>

      <div style={{ height: "500px" }}></div>

      <div>
        <EditCourseForm
          open={editCourseForm}
          onClose={handleCloseForm}
          selectedCourse={selectedCourse}
          onSave={handleSaveFormData}
          semesters={semesters}
          semestersData={semestersData}
          applicationFormId={selectedCourse?.selectedForm?.id}
        />
      </div>
    </div>
  );
};

export default STUDIENGANGSVERWALTUNG;
