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
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../contexts/AuthContext";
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
import "./CourseSelection.css";

const CourseSelection = ({ userId }) => {
  const { t, i18n } = useTranslation();
  const { setApplicationId, setCourseName, setApplicationStatus } =
    useApplicationForm();
  const { showToastError, showToastSuccess } = useToastError();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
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
  console.log(applicant_id);

  const { data: getProgramsDataResponse, isLoading } = useQuery({
    queryKey: ["getProgramsData", applicant_id],
    queryFn: () => getPrograms(applicant_id),
    enabled: Boolean(applicant_id),
  });

  const [courses, setCourses] = useState([]);

  const getRemainingTime = (startDate, endDate) => {
    const now = new Date();
    if (now > endDate) return `${t("DEADLINE_PASSED")}`;
    const diff = endDate - now; // Time difference in milliseconds
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    return `${days} ${t("DAYS")},  ${hours % 24} ${t("REMAINING")}`;
  };

  useEffect(() => {
    console.log("getProgramsDataResponse", getProgramsDataResponse);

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
              `Invalid start or end date for course ${backendData.id}`,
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
            eea_applicant: backendData.eea_applicant,
          };
        })
        .filter((course) => course !== null);

      setCourses(transformedCourses);
    }
  }, [getProgramsDataResponse]);

  const STATUS_ORDER = ["Started", "In edit", "Missing Documents", "Submitted"];
  const OPEN_STATUSES = ["Started", "In edit", "Missing Documents"];

  const getPagePermissions = (applicationStatus) => {
    const doneCount = Math.min(STATUS_ORDER.indexOf(applicationStatus) + 1, 3);

    return {
      page1: doneCount >= 1,
      page2: doneCount >= 2,
      page3: doneCount >= 3,
    };
  };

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
        closed ? t("APPLICATION_CLOSED") : t("APPLICATION_NOT_STARTED"),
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
        (requirement) => requirement.completed_modules?.length > 0,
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

  const handleContinue = (course) => {
    const backend = course.backendData;

    if (!backend?.application_id) {
      showToastError(t("APPLICATION_DATA_ERROR"));
      return;
    }

    const applicationId = backend.application_id;
    setApplicationId(applicationId);
    localStorage.setItem("applicationId", applicationId);
    localStorage.setItem("selectedCourseNameDe", course.name_de);
    localStorage.setItem("selectedCourseNameEn", course.name_en);
    setApplicationStatus(course.status);
    setCourseName(i18n.language === "de" ? course.name_de : course.name_en);

    const statusIndex = STATUS_ORDER.indexOf(course.status);

    let page = 1;
    if (statusIndex === 1) {
      page = 2;
    } else if (statusIndex >= 2) {
      page = 3;
    }

    navigate(`/user/course/App_page${page}`);
  };

  const withdrawMutation = useMutation({
    mutationFn: editApplication,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["getProgramsData", applicant_id],
      });
      queryClient.invalidateQueries({
        queryKey: ["moduleRequirements", variables.id],
      });
      queryClient.invalidateQueries({
        queryKey: ["furtherInformationData", variables.id],
      });
      queryClient.invalidateQueries({
        queryKey: ["uploadDocsData", variables.id],
      });
      queryClient.invalidateQueries({
        queryKey: ["applicantPersonalData", applicant_id],
      });
      if (
        String(variables?.id) === String(localStorage.getItem("applicationId"))
      ) {
        setApplicationId(null);
        setApplicationStatus(null);
        localStorage.removeItem("applicationId");
        localStorage.removeItem("application_form_id");
      }
      showToastSuccess(t("APPLICATION_WITHDRAWN"));
    },
    onError: (error) => {
      console.error("Withdraw Error:", error);
      showToastError(t("FAILED_TO_WITHDRAW_APPLICATION"));
    },
  });

  const handleWithdraw = async (course) => {
    const backend = course.backendData;

    if (!backend) {
      showToastError(t("APPLICATION_DATA_ERROR"));
      return;
    }

    const applicationData = {
      id: backend?.application_id,
      applicant_id,
      application_form_id: backend?.id,
      status: "Withdrawn",
    };

    try {
      await withdrawMutation.mutateAsync(applicationData);
    } catch (error) {
      console.error("Withdraw Error:", error);
      showToastError(t("FAILED_TO_WITHDRAW_APPLICATION"));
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
    <button
      type="button"
      onClick={handleDeleteAccount}
      className="nav-element"
      style={{ background: "none", border: "none", padding: 0 }}
    >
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
    </button>,
  ];

  const handlePageNavigation = (course, pageNumber) => {
    const backend = course.backendData;
    if (!backend?.application_id) {
      showToastError(t("APPLICATION_DATA_ERROR"));
      return;
    }
    const applicationId = backend.application_id;
    setApplicationId(applicationId);
    setApplicationStatus(course.status);
    setCourseName(i18n.language === "de" ? course.name_de : course.name_en);
    localStorage.setItem("applicationId", applicationId);
    localStorage.setItem("selectedCourseNameDe", course.name_de);
    localStorage.setItem("selectedCourseNameEn", course.name_en);
    localStorage.setItem("application_form_id", backend.id);
    navigate(`/user/course/App_page${pageNumber}`);
  };

  const MobileCourseCard = ({ course }) => {
    const startDate = course.application_start_date;
    const endDate = course.application_end_date;
    const now = Date.now();
    const closed = now > endDate.getTime();
    const notOpenYet = now < startDate.getTime();

    const status = course.status;
    const isSubmitted = status === "Submitted";
    const isOpenStatus = OPEN_STATUSES.includes(status);
    const isNoEEA = course.eea_applicant === false;

    let disabled = closed || notOpenYet || isNoEEA;

    let label = isOpenStatus ? t("CONTINUE") : t("APPLY");
    let color = "#5bc0de";
    let hover = "#4ba8c7";
    let onClick = isOpenStatus
      ? () => handleContinue(course)
      : () => handleApply(course);
    let tooltip = closed
      ? t("APPLICATION_CLOSED")
      : notOpenYet
        ? `${t("APPLICATION_OPENS_ON")} ${course.application_start_text}`
        : t("APPLY");

    if (isSubmitted) {
      disabled = false;
      label = t("WITHDRAW");
      color = "#d9534f";
      hover = "#c9302c";
      tooltip = t("WITHDRAW_APPLICATION");
      onClick = () => handleWithdraw(course);
    }

    if (isNoEEA) {
      disabled = true;
      label = t("NO_EEA");
      color = "#f0ad4e";
      hover = "#ec971f";
      tooltip = t("NO_EEA_INFO");
    }
    const { page1, page2, page3 } = getPagePermissions(course.status);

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
                course.application_end_date,
              )}
            </span>
          </div>
        </div>

        <div className="section-header">{t("ANWENDUNGSSEITEN")}:</div>
        <div className="page-buttons">
          <Tooltip title={t("SKILLS_TOOLTIP")}>
            <span>
              <Button
                variant="contained"
                disabled={!page1}
                onClick={() => handlePageNavigation(course, 1)}
                className="page-btn"
                style={{ backgroundColor: "#5cB85c" }}
              >
                <FontAwesomeIcon
                  icon={faFileAlt}
                  style={{ marginRight: "5px" }}
                />
                1
              </Button>
            </span>
          </Tooltip>

          <Tooltip title={t("FURTHER_INFORMATION_TOOLTIP")}>
            <span>
              <Button
                variant="contained"
                disabled={!page2}
                onClick={() => handlePageNavigation(course, 2)}
                className="page-btn"
                style={{ backgroundColor: "#5bc0de" }}
              >
                <FontAwesomeIcon
                  icon={faFileInvoice}
                  style={{ marginRight: "5px" }}
                />
                2
              </Button>
            </span>
          </Tooltip>

          <Tooltip title={t("DOCUMENTS_TOOLTIP")}>
            <span>
              <Button
                variant="contained"
                disabled={!page3}
                onClick={() => handlePageNavigation(course, 3)}
                className="page-btn"
                style={{ backgroundColor: "#337AB7" }}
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
        <Tooltip title={tooltip}>
          <span style={{ display: "inline-block" }}>
            <Button
              variant="contained"
              disabled={disabled}
              onClick={onClick}
              className="apply-btn-mobile"
              sx={{
                textTransform: "uppercase",
                fontSize: "16px",
                fontWeight: "bold",
                width: "100%",
                backgroundColor:
                  disabled && !isSubmitted && !isNoEEA ? "#d3d3d3" : color,
                "&:hover": {
                  backgroundColor:
                    disabled && !isSubmitted && !isNoEEA ? "#d3d3d3" : hover,
                },
                "&.Mui-disabled": {
                  backgroundColor: "#d3d3d3",
                  color: "white",
                },
              }}
            >
              {label}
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
          <HeaderPage centerElements={elements} homeButton={true} />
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
                                course.application_end_date,
                              )}
                            </TableCell>
                            <TableCell
                              style={{ textAlign: "center", fontSize: "22px" }}
                              align="right"
                            >
                              {(() => {
                                const { page1, page2, page3 } =
                                  getPagePermissions(course.status);
                                return (
                                  <div className="apply-btn-container">
                                    <Tooltip title={t("SKILLS_TOOLTIP")}>
                                      <span>
                                        <Button
                                          variant="contained"
                                          disabled={!page1}
                                          onClick={() =>
                                            handlePageNavigation(course, 1)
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
                                      </span>
                                    </Tooltip>

                                    <Tooltip
                                      title={t("FURTHER_INFORMATION_TOOLTIP")}
                                    >
                                      <span>
                                        <Button
                                          variant="contained"
                                          disabled={!page2}
                                          onClick={() =>
                                            handlePageNavigation(course, 2)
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
                                      </span>
                                    </Tooltip>

                                    <Tooltip title={t("DOCUMENTS_TOOLTIP")}>
                                      <span>
                                        <Button
                                          variant="contained"
                                          disabled={!page3}
                                          onClick={() =>
                                            handlePageNavigation(course, 3)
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
                                      </span>
                                    </Tooltip>
                                  </div>
                                );
                              })()}
                            </TableCell>
                            <TableCell
                              style={{ fontSize: "18px" }}
                              align="right"
                            >
                              {(() => {
                                const startDate = course.application_start_date;
                                const endDate = course.application_end_date;
                                const status = course.status;

                                if (isNaN(startDate) || isNaN(endDate)) {
                                  return (
                                    <Tooltip
                                      title={t("APPLICATION_DATE_INVALID")}
                                    >
                                      <span style={{ display: "inline-block" }}>
                                        <Button
                                          variant="contained"
                                          disabled
                                          sx={{
                                            textTransform: "uppercase",
                                            backgroundColor: "#d3d3d3",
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

                                const isSubmitted = status === "Submitted";
                                const isOpenStatus =
                                  OPEN_STATUSES.includes(status);
                                const isNoEEA = course.eea_applicant === false;

                                const disabled =
                                  isNoEEA || closed || notOpenYet;

                                let label = isOpenStatus
                                  ? t("CONTINUE")
                                  : t("APPLY");
                                let color = "#5bc0de";
                                let hover = "#4ba8c7";
                                let onClick = isOpenStatus
                                  ? () => handleContinue(course)
                                  : () => handleApply(course);
                                let tooltip = closed
                                  ? t("APPLICATION_CLOSED")
                                  : notOpenYet
                                    ? `${t("APPLICATION_OPENS_ON")} ${
                                        course.application_start_text
                                      }`
                                    : t("APPLY");

                                if (isSubmitted) {
                                  label = t("WITHDRAW") || "Zurückziehen";
                                  color = "#d9534f";
                                  hover = "#c9302c";
                                  onClick = () => handleWithdraw(course);
                                  tooltip = t("WITHDRAW_APPLICATION");
                                }

                                if (isNoEEA) {
                                  label = t("NO_EEA");
                                  color = "#f0ad4e";
                                  hover = "#ec971f";
                                  tooltip = t("NO_EEA_INFO");
                                  onClick = () => {};
                                }

                                return (
                                  <Tooltip title={tooltip}>
                                    <span style={{ display: "inline-block" }}>
                                      <Button
                                        variant="contained"
                                        disabled={disabled}
                                        onClick={onClick}
                                        sx={{
                                          textTransform: "uppercase",
                                          fontSize: isMobileView
                                            ? "16px"
                                            : "18px",
                                          fontWeight: "bold",
                                          width: isMobileView
                                            ? "100%"
                                            : "200px",
                                          backgroundColor:
                                            disabled && !isSubmitted && !isNoEEA
                                              ? "#d3d3d3"
                                              : color,
                                          "&:hover": {
                                            backgroundColor:
                                              disabled &&
                                              !isSubmitted &&
                                              !isNoEEA
                                                ? "#d3d3d3"
                                                : hover,
                                          },
                                          "&.Mui-disabled": {
                                            backgroundColor: "#d3d3d3",
                                            color: "white",
                                          },
                                        }}
                                      >
                                        {label}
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
