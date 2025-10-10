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
import Button from "@mui/material/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileAlt,
  faFileInvoice,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

import Tooltip from "@mui/material/Tooltip";
import { StarRate } from "@mui/icons-material";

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
      console.log(getProgramsDataResponse?.data, "program data");
      const backendDataArray = Array.isArray(getProgramsDataResponse.data)
        ? getProgramsDataResponse.data
        : [getProgramsDataResponse.data];

      const transformedCourses = backendDataArray
        .map((backendData) => {
          const startDate = new Date(backendData.application_start);
          const endDate = new Date(backendData.application_end);

          if (isNaN(startDate) || isNaN(endDate)) {
            console.error(
              `Invalid start or end date for course ${backendData.id}`
            );
            return null;
          }

          return {
            backendData,
            id: backendData.id,
            name_de: backendData.program.name_de,
            name_en: backendData.program.name_en,
            term_de: backendData.semester.description_de,
            term_en: backendData.semester.description_en,
            application_start_date: startDate,
            application_end_date: endDate,
            application_start_text: startDate.toLocaleString(),
            application_end_text: endDate.toLocaleString(),
            status: backendData.status || "",
          };
        })
        .filter((course) => course !== null); // Filter out invalid courses

      setCourses(transformedCourses);
    }
  }, [getProgramsDataResponse?.data]);

  const handleDeleteAccount = () => {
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
    const startDate = course.application_start_date;
    const endDate = course.application_end_date;

    console.log("StarRate", startDate);

    if (isNaN(startDate) || isNaN(endDate)) {
      showToastError(t("APPLICATION_DATE_INVALID"));
      return;
    }

    const now = Date.now();
    const closed = now > endDate.getTime();
    const notOpenYet = now < startDate.getTime();

    if (closed || notOpenYet) {
      showToastError(
        closed ? t("APPLICATION_CLOSED") : t("APPLICATION_NOT_STARTED")
      );
      return;
    }
    const backend = course.backendData;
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

        setCourseName(i18n.language === "de" ? course.name_de : course.name_en);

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
        {t("EDIT_PROFILE")}
      </p>
    </Link>,

    <a type="button" onClick={handleDeleteAccount} className="nav-element">
      <p
        style={{
          textTransform: "uppercase",
          fontSize: "27px",
          fontWeight: "bold",
        }}
      >
        {t("DELETE_ACCOUNT")}
      </p>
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
                          {t("APPLICATION_PAGES")}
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
                          {t("ACTIONS")}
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
                            {course.application_start_text}
                          </TableCell>
                          <TableCell
                            style={{ textAlign: "center", fontSize: "22px" }}
                            align="right"
                          >
                            {course.application_end_text}
                          </TableCell>
                          <TableCell
                            style={{ textAlign: "center", fontSize: "22px" }}
                            align="right"
                          >
                            <div className="apply-btn-container">
                              <Tooltip title={t("PAGE_1")}>
                                <Button
                                  variant="contained"
                                  onClick={() =>
                                    navigate(`/user/course/App_page1`)
                                  }
                                  style={{
                                    fontSize: "16px",
                                    backgroundColor: "#5cB85c",
                                    marginBottom: "5px",
                                    marginRight: "5px",
                                  }}
                                >
                                  <FontAwesomeIcon
                                    icon={faFileAlt}
                                    style={{ marginRight: "8px" }}
                                  />
                                  1
                                </Button>
                              </Tooltip>
                              <Tooltip title={t("PAGE_2")}>
                                <Button
                                  variant="contained"
                                  onClick={() =>
                                    navigate(`/user/course/App_page2`)
                                  }
                                  style={{
                                    fontSize: "16px",
                                    backgroundColor: "#5bc0de",
                                    marginBottom: "5px",
                                    marginRight: "5px",
                                    fontWeight: "bold",
                                  }}
                                >
                                  <FontAwesomeIcon
                                    icon={faFileInvoice}
                                    style={{ marginRight: "8px" }}
                                  />
                                  2
                                </Button>
                              </Tooltip>
                              <Tooltip title={t("PAGE_3")}>
                                <Button
                                  variant="contained"
                                  onClick={() =>
                                    navigate(`/user/course/App_page3`)
                                  }
                                  style={{
                                    fontSize: "16px",
                                    backgroundColor: "#337AB7",
                                    marginBottom: "5px",
                                    marginRight: "5px",
                                  }}
                                >
                                  <FontAwesomeIcon
                                    icon={faCheckCircle}
                                    style={{ marginRight: "8px" }}
                                  />
                                  3
                                </Button>
                              </Tooltip>
                            </div>
                          </TableCell>

                          {/* <TableCell
                            style={{
                              textAlign: "center",

                              fontSize: "22px",
                            }}
                            align="right"
                          >
                            <div className="apply-btn-container">
                              <div> {course.status}</div>
                            </div>
                          </TableCell> */}

                          <TableCell style={{ fontSize: "18px" }} align="right">
                            {(() => {
                              const startDate = course.application_start_date;
                              const endDate = course.application_end_date;

                              // Ensure both dates are valid before proceeding
                              if (isNaN(startDate) || isNaN(endDate)) {
                                console.error(
                                  `Invalid date for course ${course.id}: startDate=${startDate} endDate=${endDate}`
                                );
                                return (
                                  <Tooltip
                                    title={t("APPLICATION_DATE_INVALID")}
                                  >
                                    <span>
                                      <Button
                                        variant="contained"
                                        disabled
                                        sx={{
                                          textTransform: "uppercase",
                                          backgroundColor: "#d3d3d3", // Gray background for disabled
                                          "&:hover": {
                                            backgroundColor: "#d3d3d3", // Same gray color on hover
                                          },
                                          "&.Mui-disabled": {
                                            backgroundColor: "#d3d3d3", // Ensure the disabled state has the same color
                                            color: "white", // Text color for disabled state
                                          },
                                        }}
                                      >
                                        {t("APPLY")}
                                      </Button>
                                    </span>
                                  </Tooltip>
                                );
                              }

                              const now = Date.now();
                              const closed = now > endDate.getTime(); // Application is closed if now is after the end date
                              const notOpenYet = now < startDate.getTime(); // Application is not open yet if now is before the start date
                              const disabled = closed || notOpenYet;
                              const tooltipTitle = closed
                                ? t("APPLICATION_CLOSED")
                                : notOpenYet
                                ? `${t("APPLICATION_OPENS_ON")} ${
                                    course.application_start_text
                                  }`
                                : t("APPLY");

                              return (
                                <Tooltip title={tooltipTitle}>
                                  <span>
                                    <Button
                                      variant="contained"
                                      disabled={disabled}
                                      onClick={() => handleApply(course)}
                                      sx={{
                                        textTransform: "uppercase",
                                        fontSize: "18px",
                                        fontWeight: "bold",
                                        width: "150px",
                                        backgroundColor: disabled
                                          ? "#d3d3d3"
                                          : "#5bc0de", // Light blue if not disabled, gray if disabled
                                        "&:hover": {
                                          backgroundColor: disabled
                                            ? "#d3d3d3"
                                            : "#4ba8c7", // Darker blue on hover if not disabled
                                        },
                                        "&.Mui-disabled": {
                                          backgroundColor: "#d3d3d3", // Gray background when disabled
                                          color: "white", // White text when disabled
                                        },
                                      }}
                                    >
                                      {t("APPLY")}
                                    </Button>
                                  </span>
                                </Tooltip>
                              );
                            })()}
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
        headerText={t("DELETE_ACCOUNT_HEADER")}
        bodyText={[t("DELETE_ACCOUNT_BODY1"), t("DELETE_ACCOUNT_BODY2")]}
        isDialogOpen={isDeleteDialogOpen}
        setIsDialogOpen={setIsDeleteDialogOpen}
        handleConfirm={() => {
          setIsDeleteDialogOpen(false);
          deleteAccountMutation.mutate();
        }}
        confirmButtonText={t("YES")}
        cancelButtonText={t("NO")}
        buttonColor="green"
      />
    </div>
  );
};

export default CourseSelection;
