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
import {
  getPrograms,
  getModuleRequirements,
} from "../../../Apis/User_Apis/Course_Apis";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "../../../Apis/Login_APIs/services/authServices";
import { useNavigate } from "react-router-dom";
import { useLogout } from "../../../Hooks/useAuth";
import { useAuth } from "../../../contexts/AuthContext";
import { ToastContainer, toast } from "react-toastify";
import { editApplication } from "../../../Apis/User_Apis/Course_Apis";
import { useApplicationForm } from "../../../contexts/ApplicationFormContext";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import { useToastError } from "../../../contexts/ToastErrorContext";
import { deleteAccount } from "../../../Apis/User_Apis/ApplicantData_APIs";
import SaveDataPopup from "../Courses/CommonComponents/SaveDataPopup";

const CourseSelection = ({ userId }) => {
  const { t, i18n } = useTranslation();
  const { setApplicationId, setCourseName, setApplicationStatus } =
    useApplicationForm();
  const { showToastError, showToastSuccess } = useToastError();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const logoutMutation = useLogout();
  const { logout: authLogout } = useAuth();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const applicant_id = userId; // Ensure this is correctly set
  localStorage.setItem("applicant_id", applicant_id);
  console.log("userId", userId);
  const {
    data: getProgramsDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["getProgramsData", applicant_id],
    queryFn: () => {
      return getPrograms(applicant_id);
    },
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
    setIsDeleteDialogOpen(true);
  };

  const applyMutation = useMutation({
    mutationFn: editApplication,
    onSuccess: () => {
      // Refresh the course list
      queryClient.invalidateQueries({
        queryKey: ["getProgramsData", applicant_id],
      });

      // Navigate to application page
      navigate("/course/App_page1");
    },
    onError: (error) => {
      console.error("Apply Error:", error);
      showToastError(t("FAILED_TO_START_APPLICATION"));
    },
  });

  const handleApply = async (course) => {
    const backend = course.backendData; // Get backend data from stored reference
    localStorage.setItem("application_form_id", backend?.id);
    localStorage.setItem("course_id", backend?.application_id);

    console.log(backend, "backend data");

    if (!backend) {
      showToastError(t("APPLICATION_DATA_ERROR"));
      return;
    }
    const applicationData = {
      id: backend?.application_id,
      applicant_id: applicant_id,
      application_form_id: backend?.id,
    };

    console.log(applicationData, "applicationData");

    try {
      // Await the mutation to ensure we get the response
      const response = await applyMutation.mutateAsync(applicationData);
      const { data: moduleData } = await getModuleRequirements(response.data);
      const hasExistingModules = moduleData?.requirements?.some(
        (requirement) => requirement.completed_modules?.length > 0
      );

      console.log(moduleData);

      if (response?.message && response?.data) {
        setApplicationId(response.data);

        localStorage.setItem("applicationId", response.data);

        localStorage.setItem("selectedCourseNameDe", course.name_de);
        localStorage.setItem("selectedCourseNameEn", course.name_en);
        setApplicationStatus(course.status);
        console.log(course.status);

        // Set correct course name based on current language
        setCourseName(i18n.language === "de" ? course.name_de : course.name_en);
        // Navigate to the application page after success
        if (!hasExistingModules) {
          showToastSuccess(t("APPLICATION_STARTED"));
        }

        navigate("/user/course/App_page1");
      } else {
        throw new Error("Unexpected API response format");
      }
    } catch (error) {
      console.error("Apply Error:", error);

      showToastError(t("FAILED_TO_START_APPLICATION"));
    }
  };

  const deleteAccountMutation = useMutation({
    mutationFn: () => deleteAccount({ applicant_id: applicant_id }),
    onSuccess: () => {
      showToastSuccess("Your account has been deleted.");
      authLogout();
      navigate("/login");
    },
    onError: (error) => {
      console.error("Delete Error:", error);
      showToastError("Failed to delete your account.");
    },
  });

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();

      // Clear auth context
      authLogout();

      // Navigate to login
      navigate("/login");

      showToastSuccess(t("LOGOUT_SUCCESS"));
    } catch (error) {
      console.error("Logout Error:", error);
      showToastError(t("FAILED_LOGOUT"));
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
          <HeaderPage centerElements={elements} hideLogout={true} />
        </div>
        {isLoading ? (
          <LoadingAnimation />
        ) : (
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
                          {t("TERM")}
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

                        {/* <TableCell
                          align="right"
                          className="table-metadata"
                          style={{
                            fontWeight: "bold",
                            textAlign: "center",
                            fontSize: "22px",
                          }}
                        >
                          {t("WITHDRAW")}
                        </TableCell>*/}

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
                          {/* <TableCell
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
                          </TableCell>*/}
                          <TableCell
                            style={{
                              textAlign: "center",

                              fontSize: "22px",
                            }}
                            align="right"
                          >
                            <div className="apply-btn-container">
                              <div
                                style={{
                                  backgroundColor: "orange",
                                  width: "100%",
                                }}
                                className="apply-btn"
                              >
                                {" "}
                                {course.status}
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>
            </div>
          </div>
        )}
      </div>
      <SaveDataPopup
        headerText="Are you sure you want to delete your profile?"
        bodyText={[
          "All of your data will be permanently deleted.",
          "The only way to apply again will be to create a new account.",
        ]}
        isDialogOpen={isDeleteDialogOpen}
        setIsDialogOpen={setIsDeleteDialogOpen}
        handleConfirm={() => {
          setIsDeleteDialogOpen(false);
          deleteAccountMutation.mutate();
        }}
        confirmButtonText={t("YES")}
        cancelButtonText={t("NO")}
        buttonColor="#d9534f"
      />
    </div>
  );
};

export default CourseSelection;
