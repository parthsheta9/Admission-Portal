import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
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
import "./CourseSelection.css";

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
  const [isMobileView, setIsMobileView] = useState(false);

  // Check screen size on mount and resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 900);
    };

    handleResize(); // Set initial state
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const applicant_id = userId;
  localStorage.setItem("applicant_id", applicant_id);

  const {
    data: getProgramsDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["getProgramsData", applicant_id],
    queryFn: () => getPrograms(applicant_id),
    enabled: Boolean(applicant_id),
  });

  const [courses, setCourses] = useState([]);

  const getRemainingTime = (startDate, endDate) => {
    const now = new Date();
    if (now > endDate) return "Deadline passed";
    const diff = endDate - now; // Time difference in milliseconds
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    return `${days} ${t("DAYS")}  ${hours % 24} ${t("REMAINING")}`;
  };
  const hasStarted = (course) => {
    return Boolean(course?.status && course.status.trim() !== "");
  };

  useEffect(() => {
    console.log("getProgramsDataResponse", getProgramsDataResponse);
    console.log("applicant_id", applicant_id);
    if (getProgramsDataResponse?.data) {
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
        .filter((course) => course !== null);

      setCourses(transformedCourses);
    }
  }, [getProgramsDataResponse?.data]);

  const handleDeleteAccount = () => {
    setIsDeleteDialogOpen(true);
  };

  const applyMutation = useMutation({
    mutationFn: editApplication,
    throwOnError: false,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["getProgramsData", applicant_id],
      });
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

    if (!backend) {
      showToastError(t("APPLICATION_DATA_ERROR"));
      return;
    }

    const applicationData = {
      id: backend?.application_id,
      applicant_id: applicant_id,
      application_form_id: backend?.id,
    };
    let response;
    try {
      response = await applyMutation.mutateAsync(applicationData);

      if (!response?.data) {
        showToastError(t("FAILED_TO_START_APPLICATION"));
        return;
      }

      let moduleData;
      try {
        const result = await getModuleRequirements(response.data);
        moduleData = result?.data;
      } catch (err) {
        showToastError(t("PROFILE_NOT_CREATED"));
        return;
      }
      const hasExistingModules = moduleData?.requirements?.some(
        (requirement) => requirement.completed_modules?.length > 0
      );
      setApplicationId(response.data);
      localStorage.setItem("applicationId", response.data);
      localStorage.setItem("selectedCourseNameDe", course.name_de);
      localStorage.setItem("selectedCourseNameEn", course.name_en);
      setApplicationStatus(course.status);
      setCourseName(i18n.language === "de" ? course.name_de : course.name_en);

      if (!hasExistingModules) {
        showToastSuccess(t("APPLICATION_STARTED"));
      }

      navigate("/user/course/App_page1");
    } catch (err) {
      const backendMsg = err?.response?.data?.message;
      if (backendMsg) {
        showToastError(backendMsg);
      } else {
        showToastError(t("FAILED_TO_START_APPLICATION"));
      }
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

  const elements = [
    <Link
      to="/user/edit-profile"
      state={{ margin: "0px" }}
      className="nav-element"
    >
      <p
        style={{
          textTransform: "uppercase",
          fontSize: "27px",
          fontWeight: "bold",
          margin: "0px",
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
          margin: "0px",
        }}
      >
        {t("DELETE_ACCOUNT")}
      </p>
    </a>,
  ];

  const MobileCourseCard = ({ course }) => {
    const started = Boolean(course?.status && course.status.trim() !== "");

    const startDate = course.application_start_date;
    const endDate = course.application_end_date;
    const now = Date.now();
    const closed = now > endDate.getTime();
    const notOpenYet = now < startDate.getTime();
    const disabled = closed || notOpenYet;
    const tooltipTitle = closed
      ? t("APPLICATION_CLOSED")
      : notOpenYet
      ? `${t("APPLICATION_OPENS_ON")} ${course.application_start_text}`
      : t("APPLY");

    return (
      <div className="mobile-course-card">
        <h3 className="course-title">
          {i18n.language === "de" ? course.name_de : course.name_en}
        </h3>

        <div className="course-details">
          <div className="detail-row">
            <span className="label">{t("TERM")}:</span>
            <span className="value">
              {i18n.language === "de" ? course.term_de : course.term_en}
            </span>
          </div>
          <div className="detail-row">
            <span className="label">{t("APP_START")}:</span>
            <span className="value">{course.application_start_text}</span>
          </div>
          <div className="detail-row">
            <span className="label">{t("APP_END")}:</span>
            <span className="value">{course.application_end_text}</span>
          </div>
          <div className="detail-row">
            <span className="label">{t("DEADLINE")}:</span>
            <span className="value">
              {getRemainingTime(
                course.application_start_date,
                course.application_end_date
              )}
            </span>
          </div>
        </div>

        <div className="section-header">{t("ANWENDUNGSSEITEN")}:</div>
        <div className="page-buttons">
          <Tooltip
            title={!started ? t("START_APPLICATION_FIRST") : t("PAGE_1")}
          >
            <span>
              <Button
                variant="contained"
                disabled={!started}
                onClick={() => navigate(`/user/course/App_page1`)}
                className="page-btn"
                style={{ backgroundColor: !started ? "#d3d3d3" : "#5cB85c" }}
              >
                <FontAwesomeIcon
                  icon={faFileAlt}
                  style={{ marginRight: "5px" }}
                />
                1
              </Button>
            </span>
          </Tooltip>

          <Tooltip
            title={!started ? t("START_APPLICATION_FIRST") : t("PAGE_2")}
          >
            <span>
              <Button
                variant="contained"
                disabled={!started}
                onClick={() => navigate(`/user/course/App_page2`)}
                className="page-btn"
                style={{ backgroundColor: !started ? "#d3d3d3" : "#5bc0de" }}
              >
                <FontAwesomeIcon
                  icon={faFileInvoice}
                  style={{ marginRight: "5px" }}
                />
                2
              </Button>
            </span>
          </Tooltip>

          <Tooltip
            title={!started ? t("START_APPLICATION_FIRST") : t("PAGE_3")}
          >
            <span>
              <Button
                variant="contained"
                disabled={!started}
                onClick={() => navigate(`/user/course/App_page3`)}
                className="page-btn"
                style={{ backgroundColor: !started ? "#d3d3d3" : "#337AB7" }}
              >
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  style={{ marginRight: "5px" }}
                />
                3
              </Button>
            </span>
          </Tooltip>
        </div>

        <div className="section-header">{t("AKTIONEN")}:</div>
        <Tooltip title={tooltipTitle}>
          <span>
            <Button
              variant="contained"
              disabled={disabled}
              onClick={() => handleApply(course)}
              className="apply-btn-mobile"
              sx={{
                textTransform: "uppercase",
                fontSize: "16px",
                fontWeight: "bold",
                width: "100%",
                backgroundColor: disabled ? "#d3d3d3" : "#5bc0de",
                "&:hover": {
                  backgroundColor: disabled ? "#d3d3d3" : "#4ba8c7",
                },
                "&.Mui-disabled": {
                  backgroundColor: "#d3d3d3",
                  color: "white",
                },
              }}
            >
              {t("BEWERBEN")}
            </Button>
          </span>
        </Tooltip>
      </div>
    );
  };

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
            {/* Desktop/Tablet View */}
            {!isMobileView && (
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
                            className="table-metadata"
                            align="right"
                            style={{
                              fontWeight: "bold",
                              fontSize: "22px",
                              textAlign: "center",
                            }}
                          >
                            {t("DEADLINE")}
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
                              {getRemainingTime(
                                course.application_start_date,
                                course.application_end_date
                              )}
                            </TableCell>
                            <TableCell
                              style={{ textAlign: "center", fontSize: "22px" }}
                              align="right"
                            >
                              <div className="apply-btn-container">
                                <Tooltip
                                  title={
                                    !hasStarted(course)
                                      ? t("START_APPLICATION_FIRST")
                                      : t("PAGE_1")
                                  }
                                >
                                  <span>
                                    <Button
                                      variant="contained"
                                      disabled={!hasStarted(course)}
                                      onClick={() =>
                                        navigate(`/user/course/App_page1`)
                                      }
                                      style={{
                                        fontSize: "16px",
                                        backgroundColor: !hasStarted(course)
                                          ? "#d3d3d3"
                                          : "#5cB85c",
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
                                  </span>
                                </Tooltip>

                                <Tooltip
                                  title={
                                    !hasStarted(course)
                                      ? t("START_APPLICATION_FIRST")
                                      : t("PAGE_2")
                                  }
                                >
                                  <span>
                                    <Button
                                      variant="contained"
                                      disabled={!hasStarted(course)}
                                      onClick={() =>
                                        navigate(`/user/course/App_page2`)
                                      }
                                      style={{
                                        fontSize: "16px",
                                        backgroundColor: !hasStarted(course)
                                          ? "#d3d3d3"
                                          : "#5bc0de",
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
                                  </span>
                                </Tooltip>

                                <Tooltip
                                  title={
                                    !hasStarted(course)
                                      ? t("START_APPLICATION_FIRST")
                                      : t("PAGE_3")
                                  }
                                >
                                  <span>
                                    <Button
                                      variant="contained"
                                      disabled={!hasStarted(course)}
                                      onClick={() =>
                                        navigate(`/user/course/App_page3`)
                                      }
                                      style={{
                                        fontSize: "16px",
                                        backgroundColor: !hasStarted(course)
                                          ? "#d3d3d3"
                                          : "#337AB7",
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
                                  </span>
                                </Tooltip>
                              </div>
                            </TableCell>
                            <TableCell
                              style={{ fontSize: "18px" }}
                              align="right"
                            >
                              {(() => {
                                const startDate = course.application_start_date;
                                const endDate = course.application_end_date;

                                if (isNaN(startDate) || isNaN(endDate)) {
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
                                            backgroundColor: "#d3d3d3",
                                            "&:hover": {
                                              backgroundColor: "#d3d3d3",
                                            },
                                            "&.Mui-disabled": {
                                              backgroundColor: "#d3d3d3",
                                              color: "white",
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
                                const closed = now > endDate.getTime();
                                const notOpenYet = now < startDate.getTime();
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
                                            : "#5bc0de",
                                          "&:hover": {
                                            backgroundColor: disabled
                                              ? "#d3d3d3"
                                              : "#4ba8c7",
                                          },
                                          "&.Mui-disabled": {
                                            backgroundColor: "#d3d3d3",
                                            color: "white",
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
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </div>
              </div>
            )}

            {/* Mobile View */}
            {isMobileView && (
              <div className="mobile-courses-container">
                {courses.map((course) => (
                  <MobileCourseCard key={course.id} course={course} />
                ))}
              </div>
            )}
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
