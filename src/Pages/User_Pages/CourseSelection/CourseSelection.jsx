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
import { getPrograms } from "../../../Apis/User_Apis/Course_Apis";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "../../../Apis/Login_APIs/services/authServices";
import { useNavigate } from "react-router-dom";
import { useLogout } from "../../../Hooks/useAuth";
import { useAuth } from "../../../contexts/AuthContext";
import { ToastContainer, toast } from "react-toastify";
import { editApplication } from "../../../Apis/User_Apis/Course_Apis";

const CourseSelection = ({ userId }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const logoutMutation = useLogout();
  const { logout: authLogout } = useAuth();
  const applicant_id = "8c6a79a6-4e71-46cb-b5c5-3f9a06165097";
  //const applicant_id = userId; // Ensure this is correctly set
  const application_id = "8c6a79a6-4e71-46cb-b5c5-3f9a06165097";
  const {
    data: getProgramsDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["getProgramsData", application_id],
    queryFn: () => getPrograms(application_id),
    enabled: Boolean(applicant_id),
  });

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    if (getProgramsDataResponse?.data) {
      const backendDataArray = Array.isArray(getProgramsDataResponse.data)
        ? getProgramsDataResponse.data
        : [getProgramsDataResponse.data]; // Ensure it's always an array

      const transformedCourses = backendDataArray.map((backendData) => ({
        backendData,
        id: backendData.id,
        name_de: backendData.program.name_de,
        name_en: backendData.program.name_en,
        term_de: backendData.semester.description_de,
        term_en: backendData.semester.description_en,
        application_start: new Date(
          backendData.application_start
        ).toLocaleString(),
        application_end: new Date(backendData.application_end).toLocaleString(),
        status: backendData.status || "",
      }));

      setCourses(transformedCourses);
    }
  }, [getProgramsDataResponse?.data]);

  const handleDeleteProfile = () => {
    //  delete logic
    alert("Profile deleted!");
    //  redirect or perform other actions after deleting
  };

  const applyMutation = useMutation({
    mutationFn: editApplication,
    onSuccess: () => {
      toast.success("Application successfully started!", {
        position: "top-right",
        style: { backgroundColor: "#56baed", color: "white" },
      });

      // Refresh the course list
      queryClient.invalidateQueries({
        queryKey: ["getProgramsData", applicant_id],
      });

      // Navigate to application page
      navigate("/course/App_page1");
    },
    onError: (error) => {
      console.error("Apply Error:", error);
      toast.error("Failed to start application. Please try again.", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        style: {
          backgroundColor: "red",
          color: "white",
          fontWeight: "bold",
          width: "100%",
          "--toastify-icon-color-error": "white",
        },
      });
    },
  });

  const handleApply = (course) => {
    const backend = course.backendData; // Get backend data from stored reference

    if (!backend) {
      toast.error("Application data is missing. Please try again.");
      return;
    }
    const applicationData = {
      id: backend?.id,
      applicant_id: applicant_id,
      application_form_id: backend?.program.id,
      status: backend?.status,
    };
    console.log(applicationData);
    applyMutation.mutate(applicationData);
  };

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();

      // Clear auth context
      authLogout();

      // Navigate to login
      navigate("/login");

      toast.success("Logged out successfully!", {
        position: "top-right",
        style: { backgroundColor: "#56baed", color: "white" },
      });
    } catch (error) {
      console.error("Logout Error:", error);
      toast.error("Failed to logout. Please try again.", {
        position: "top-right",
        style: { backgroundColor: "red", color: "white" },
      });
    }
  };
  const elements = [
    <Link to="/user/edit-profile" className="nav-element">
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
                        {t("APP_START")}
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
                        {t("APP_END")}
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
                        {t("WITHDRAW")}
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
                          {i18n.language === "de"
                            ? course.name_de
                            : course.name_en}
                        </TableCell>
                        <TableCell
                          style={{ textAlign: "center", fontSize: "22px" }}
                          align="right"
                        >
                          {i18n.language === "de"
                            ? course.term_de
                            : course.term_en}
                        </TableCell>
                        <TableCell
                          style={{ textAlign: "center", fontSize: "22px" }}
                          align="right"
                        >
                          {course.application_start}
                        </TableCell>
                        <TableCell
                          style={{ textAlign: "center", fontSize: "22px" }}
                          align="right"
                        >
                          {course.application_end}
                        </TableCell>
                        <TableCell style={{ fontSize: "18px" }} align="right">
                          <div className="apply-btn-container">
                            <Link
                              to={``}
                              className="apply-btn"
                              onClick={() => handleApply(course)}
                            >
                              {t("APPLY")}
                            </Link>
                          </div>
                        </TableCell>
                        <TableCell
                          style={{ textAlign: "center", fontSize: "22px" }}
                          align="right"
                        >
                          <div className="apply-btn-container">
                            <a
                              style={{ backgroundColor: "#d43f3a" }}
                              className="apply-btn"
                            >
                              Withdraw
                            </a>
                          </div>
                        </TableCell>
                        <TableCell
                          className="statusApplication-btn"
                          style={{ textAlign: "center", fontSize: "22px" }}
                          align="right"
                        >
                          <button className="glyphicon">{course.status}</button>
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
      <ToastContainer />
    </div>
  );
};

export default CourseSelection;
