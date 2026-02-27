import { useState, useEffect } from "react";
import Arrow from "../../../Resources/arrow.png";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useForm, FormProvider } from "react-hook-form";
import NavBarUserPages from "../NavBarUserPages/NavBarUserPages";
import SaveDataPopup from "../Courses/CommonComponents/SaveDataPopup";
import HeaderPage from "../Courses/CommonComponents/HeaderPage";
import AddEnglishProficiency from "../Courses/CommonComponents/AddEnglishProficiency";
import {
  getfurtherInformationData,
  editFurtherInformationData,
} from "../../../Apis/User_Apis/Course_Apis";
import { useUniversityData } from "../../../contexts/UniversityData";
import { useToastError } from "../../../contexts/ToastErrorContext";
import { useApplicationForm } from "../../../contexts/ApplicationFormContext";
import InputDisabler from "../Courses/CommonComponents/InputDisabler";

const ApplicationPage2 = () => {
  const { showToastError, showToastSuccess } = useToastError();
  const { getUniversityName } = useUniversityData();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const methods = useForm({
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      english_proficiency: {}, // Initialized as an empty object
      priority: [],
      successfulCompletion: "",
      failedExam: "",
      privacyPolicy: false,
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
    setValue,
    reset,
    watch,
  } = methods;

  const goBack = () => {
    navigate(-1);
  };
  const successfulCompMaster = watch("successfulCompletion");
  const failedMaster = watch("failedExam");
  const privacyPolicyChecked = watch("privacyPolicy");
  const [formDataToSubmit, setFormDataToSubmit] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false); // Controls SaveDataPopup visibility

  const watchEnglishProficiency = watch("english_proficiency");
  const { applicationId, setApplicationId, translatedCourseName } =
    useApplicationForm();
  const storedApplicationId = localStorage.getItem("applicationId");
  const application_id = applicationId || storedApplicationId;

  useEffect(() => {
    if (!applicationId && storedApplicationId) {
      setApplicationId(storedApplicationId);
    }
  }, [applicationId, storedApplicationId, setApplicationId]);

  const { data: furtherInformationDataResponse } = useQuery({
    queryKey: ["furtherInformationData", application_id],
    queryFn: () => getfurtherInformationData(application_id),
    enabled: Boolean(application_id),
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnReconnect: "always",
    refetchOnWindowFocus: false,
    retry: 0,
    useErrorBoundary: false,
    onError: (err) => {
      const msg =
        err?.response?.data?.message || err?.message || t("FAILED_TO_LOAD");
      showToastError(msg);
    },
  });

  const applicationStatus =
    furtherInformationDataResponse?.data?.application_status;
  const isLocked =
    furtherInformationDataResponse?.data && applicationStatus !== "In edit";

  useEffect(() => {
    if (watchEnglishProficiency) {
      clearErrors("english_proficiency");
    }
  }, [watchEnglishProficiency, clearErrors]);

  useEffect(() => {
    if (privacyPolicyChecked) {
      clearErrors("privacyPolicy");
    }
  }, [privacyPolicyChecked, clearErrors]);

  useEffect(() => {
    const settings =
      furtherInformationDataResponse?.data?.double_degree_applications
        ?.settings || [];
    if (settings.length) {
      const blanks = settings.map(() => "");
      reset({
        doubleDegreeDecision: [...blanks],
        priority: [...blanks],
        english_proficiency: [...blanks],
        ...methods.getValues(),
      });
    }
  }, [furtherInformationDataResponse?.data, reset, methods]);

  const mutation = useMutation({
    mutationFn: editFurtherInformationData,
    retry: 0,
    onSuccess: () => {
      showToastSuccess(t("DATA_SAVED"));
      setIsDialogOpen(true);
    },
    onError: (error) => {
      console.error("🛑 Error submitting application:", error);

      // Extracting error details
      let errorMessage = t("FAILED_SUBMITION_TRY_AGAIN");
      if (error.response) {
        // Server responded with an error (4xx, 5xx)
        console.error("📌 Server Response:", error.response);
        errorMessage =
          error.response.data?.message ||
          `Server error: ${error.response.status} - ${error.response.statusText}`;
      } else if (error.request) {
        // No response from server (network issue)
        console.error(
          "📌 Network error - No response received:",
          error.request,
        );
        errorMessage =
          "Network error: Unable to reach the server. Check your internet connection.";
      } else {
        // Other unexpected errors
        console.error("📌 Unexpected error:", error.message);
        errorMessage = `Unexpected error: ${error.message}`;
      }

      // Displaying detailed error message in toast
      showToastError(errorMessage);
      setIsDialogOpen(false);
    },
  });

  useEffect(() => {
    if (furtherInformationDataResponse?.data) {
      console.log("🔹 API Response:", furtherInformationDataResponse?.data);

      const data = furtherInformationDataResponse.data;
      if (data.declarations) {
        setValue(
          "uniCourseData1",
          data.declarations.finished_related_master_program_details || "",
        );

        setValue(
          "successfulCompletion",
          data.declarations.finished_related_master_program ? "true" : "false",
        );
        setValue(
          "failedExam",
          data.declarations.failed_related_program ? "true" : "false",
        );

        setValue(
          "uniCourseData2",
          data.declarations.failed_related_program_details || "",
        );

        setValue("privacyPolicy", data.declarations.privacy_statement);
      }
      if (isLocked) {
        setValue("privacyPolicy", true);
      }

      if (data?.double_degree_applications?.data) {
        data?.double_degree_applications.data.forEach((dd, idx) => {
          if (dd.language_proficiency_id) {
            setValue(`english_proficiency.${idx}`, dd.language_proficiency_id);
            setValue(`priority.${idx}`, dd.priority);
            setValue(`doubleDegreeDecision.${idx}`, "true");
          }
        });
      }
    }
  }, [furtherInformationDataResponse?.data, isLocked, setValue]);

  const parseDescriptionWithLinks = (description) => {
    const text = typeof description === "string" ? description : "";
    return text.replace(
      /(https?:\/\/[^\s]+)/g,
      '<a href="$1" target="_blank" rel="noopener noreferrer" style="color: blue; text-decoration: underline;">$1</a>',
    );
  };

  const ProgramDescription = ({ description }) => {
    return (
      <p
        style={{ marginTop: "25px", textAlign: "justify" }}
        dangerouslySetInnerHTML={{
          __html: parseDescriptionWithLinks(description),
        }}
      />
    );
  };

  const handleValidation = (data) => {
    let errors = [];

    if (!data.successfulCompletion) {
      setError("successfulCompletion", {
        type: "manual",
        message: t("REQUIRED_FIELD"),
      });
      errors.push(t("SUCCESSFUL_COMPLETION"));
    }

    if (
      furtherInformationDataResponse?.data?.double_degree_applications?.settings
        .length > 0 &&
      !data.doubleDegreeDecision
    ) {
      setError("doubleDegreeDecision", {
        type: "manual",
        message: t("REQUIRED_FIELD"),
      });
      errors.push(t("DOUBLE_DEGREE_QUESTION"));
    }

    if (!data.privacyPolicy) {
      setError("privacyPolicy", {
        type: "manual",
        message: t("PRIVACY_POLICY"),
      });
      errors.push(t("PRIVACY_POLICY"));
    }

    if (!data.failedExam) {
      setError("failedExam", {
        type: "manual",
        message: t("REQUIRED_FIELD"),
      });
      errors.push(t("FAILED_EXAM"));
    }

    furtherInformationDataResponse?.data?.double_degree_applications?.settings?.forEach(
      (program, index) => {
        if (
          data.doubleDegreeDecision?.[index] === "true" &&
          !data.english_proficiency?.[index]
        ) {
          setError(`english_proficiency.${index}`, {
            type: "manual",
            message: t("ENGLISH_PROFICIENCY_REQUIRED"),
          });
          errors.push(
            `${t("ENGLISH_PROFICIENCY_REQUIRED")} program ${index + 1}.`,
          );
        }
      },
    );

    if (data.successfulCompletion === "true" && !data.uniCourseData1) {
      setError("uniCourseData1", {
        type: "manual",
        message: t("REQUIRED_FIELD"),
      });
      errors.push(t("PREVIOUS_COMPLETED_MASTER"));
    }

    if (data.failedExam === "true" && !data.uniCourseData2) {
      setError("uniCourseData2", {
        type: "manual",
        message: t("REQUIRED_FIELD"),
      });
      errors.push(t("FAILED_MASTER"));
    }

    if (errors.length > 0) {
      errors.forEach((error, index) => {
        setTimeout(() => {
          showToastError(error);
        }, index * 100);
      });
      return false; // 🚨 Fix: Return `false` when validation fails
    }

    return true; // ✅ Return `true` when validation passes
  };

  const bodyText = [
    <p
      style={{
        whiteSpace: "pre-line",
        textAlign: "center",
        fontSize: "22px",
      }}
    >
      {t("FURTHER_INFO_BODY")}
    </p>,
  ];

  const handlePopupContinue = () => {
    if (!formDataToSubmit) return;

    mutation.mutate(formDataToSubmit, {
      onSuccess: () => {
        setIsDialogOpen(false);
        navigate("/user/course/App_page3");
      },
      onError: (e) => {
        showToastError(
          e?.response?.data?.message ||
            e?.message ||
            t("FAILED_SUBMITION_TRY_AGAIN"),
        );
      },
      onSettled: () => setIsDialogOpen(false),
    });
  };
  // setIsDialogOpen(false);
  const onSubmit = (data) => {
    if (!application_id) {
      showToastError(t("APPLICATION_DATA_ERROR"));
      return;
    }

    if (!furtherInformationDataResponse?.data?.id) {
      showToastError(t("FAILED_TO_LOAD"));
      return;
    }

    if (!handleValidation(data)) return;

    const transformedData = {
      id: furtherInformationDataResponse?.data?.id,
      application_status: "Missing Documents",
      double_degree_applications: {
        data: furtherInformationDataResponse?.data?.double_degree_applications?.settings?.map(
          (program, index) => ({
            application_id: application_id,
            double_degree_id: program.id,
            applied: data.doubleDegreeDecision?.[index] === "true",
            priority: data.priority?.[index] || null,
            language_proficiency_id: data.english_proficiency?.[index] || "",
          }),
        ),
      },
      declarations: {
        finished_related_master_program: data.successfulCompletion === "true",
        finished_related_master_program_details: data.uniCourseData1 || "",
        failed_related_program: data.failedExam === "true",
        failed_related_program_details: data.uniCourseData2 || "",
        complete_and_truthful: data.privacyPolicy || false,
        saved: new Date().toISOString(),
      },
    };
    console.log(transformedData);
    setFormDataToSubmit(transformedData);
    setIsDialogOpen(true);
  };

  const headerText = `${t("APPLICATION_HEADER")} ${translatedCourseName}`;
  const isFormReady = Boolean(furtherInformationDataResponse?.data);
  return (
    <div key={application_id}>
      <NavBarUserPages applicationStatus={applicationStatus} page="2" />
      <HeaderPage headerText={headerText} homeButton={true}></HeaderPage>

      <div
        className="module-container"
        style={{ marginBottom: "50px", padding: "50px" }}
      >
        <div className="component-container">
          <FormProvider {...methods}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              style={{ marginBottom: "120px" }}
            >
              {furtherInformationDataResponse?.data?.double_degree_applications?.settings?.map(
                (programInfo, index, array) => {
                  const doubleDegreeSelected = watch(
                    `doubleDegreeDecision.${index}`,
                  );
                  const isMultiplePrograms = array.length > 1;

                  return (
                    <div
                      key={programInfo.id}
                      className="p-4 border-b"
                      style={{
                        marginTop: "30px",
                        border: "2.5px solid #515151",
                        padding: "30px",
                        backgroundColor: "#eeeeee",
                        borderRadius: "20px",
                      }}
                    >
                      <p style={{ fontSize: "35px", fontWeight: "bold" }}>
                        Double Degree Program {t("WITH")}{" "}
                        {getUniversityName(programInfo.university_id)} {t("IN")}{" "}
                        {programInfo.semester_type}
                      </p>
                      <div style={{ marginTop: "20px" }} className="line"></div>
                      <ProgramDescription
                        description={
                          i18n.language === "de"
                            ? programInfo.description_de
                            : programInfo.description_en
                        }
                      />

                      <div
                        style={{ marginTop: "30px", marginBottom: "80px" }}
                        className="form-group"
                      >
                        <label>
                          {t("DOUBLE_DEGREE_APPLY")}{" "}
                          <span style={{ color: "#a94442" }}>*</span>
                        </label>
                        <select
                          {...register(`doubleDegreeDecision.${index}`)}
                          style={{
                            minHeight: "40px",
                            minWidth: "300px",
                            backgroundColor: errors?.doubleDegreeDecision?.[
                              index
                            ]
                              ? "#F8E4E4"
                              : "white",
                            border: errors?.doubleDegreeDecision?.[index]
                              ? "3px solid #a94442"
                              : "2.5px solid #ccc",
                            padding: "5px",
                          }}
                        >
                          <option value="">{t("PLEASE_SELECT")}</option>
                          <option value="true">{t("YES")}</option>
                          <option value="false">{t("NO")}</option>
                        </select>
                        {errors.doubleDegreeDecision?.[index] && (
                          <p style={{ color: "#a94442" }}>
                            {errors.doubleDegreeDecision[index].message}
                          </p>
                        )}

                        {/* Priority Input - Only required when "Yes" is selected */}
                        {isMultiplePrograms &&
                          doubleDegreeSelected === "true" && (
                            <>
                              <label>
                                {t("PRIORITY")}{" "}
                                <span style={{ color: "#a94442" }}>*</span>
                              </label>
                              <input
                                type="number"
                                {...register(`priority.${index}`, {
                                  required:
                                    doubleDegreeSelected === "true"
                                      ? "Priority is required."
                                      : false,
                                })}
                                min={1}
                                onKeyDown={(e) => {
                                  if (["e", "E", "+", "-"].includes(e.key)) {
                                    e.preventDefault();
                                  }
                                }}
                                style={{
                                  minHeight: "40px",
                                  minWidth: "300px",
                                  backgroundColor: errors?.priority?.[index]
                                    ? "#F8E4E4"
                                    : "white",
                                  border: errors?.priority?.[index]
                                    ? "3px solid #a94442"
                                    : "2.5px solid #ccc",
                                  padding: "5px",
                                }}
                              />
                              {errors.priority?.[index] && (
                                <p style={{ color: "#a94442" }}>
                                  {errors.priority[index].message}
                                </p>
                              )}
                            </>
                          )}
                      </div>

                      {programInfo.english_proficiencies_list &&
                        doubleDegreeSelected === "true" && (
                          <AddEnglishProficiency
                            key={`page2-english-prof-${index}`}
                            index={index}
                            name="english_proficiency"
                            application_form_id={applicationId}
                            options={programInfo?.english_proficiencies_list}
                          />
                        )}
                    </div>
                  );
                },
              )}

              {/* Further Mandatory Information */}
              <div style={{ marginTop: "60px" }}>
                <p
                  style={{
                    fontSize: "35px",
                    marginTop: "25px",
                    marginBottom: "20px",
                    fontWeight: "bold",
                  }}
                >
                  {t("FURTHER_MANDATORY")}
                </p>
                <div className="line"></div>

                {/* Successful Master Completion */}

                <div>
                  <div className="form-group">
                    <label>
                      {t("DEGREE_COMPLETE")}{" "}
                      <span style={{ color: "#a94442" }}>*</span>
                    </label>
                    <select
                      {...register("successfulCompletion")}
                      style={{
                        minHeight: "40px",
                        minWidth: "300px",
                        backgroundColor: errors?.successfulCompletion
                          ? "#F8E4E4"
                          : "white",
                        border: errors?.successfulCompletion
                          ? "3px solid #a94442"
                          : "2.5px solid #ccc",
                        padding: "5px",
                        borderRadius: "4px",
                      }}
                    >
                      <option value="" disabled>
                        {t("PLEASE_SELECT")}
                      </option>
                      <option value="true">{t("YES")}</option>
                      <option value="false">{t("NO")}</option>
                    </select>
                  </div>
                  {successfulCompMaster === "true" && (
                    <div className="form-group">
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "20px",
                        }}
                      >
                        <img
                          src={Arrow}
                          style={{
                            width: "20px",
                            height: "15px",
                            marginTop: "17px",
                          }}
                          alt="arrow"
                        ></img>
                        <label>
                          {t("WHICH_COURSE")}{" "}
                          <span style={{ color: "#a94442" }}>*</span>
                        </label>
                      </div>

                      <input
                        placeholder={t("CLOSELY_RELATED_MASTER")}
                        type="text"
                        name="uniCourseData1"
                        {...register("uniCourseData1")}
                        style={{
                          minHeight: "80px",
                          minWidth: "570px",
                          backgroundColor: errors?.uniCourseData1
                            ? "#F8E4E4"
                            : "white",
                          borderColor: errors?.uniCourseData1
                            ? "#a94442"
                            : "#ccc",
                        }}
                      ></input>
                    </div>
                  )}
                </div>

                {/* Failed Master's Program */}

                <div>
                  <div className="form-group">
                    <label>
                      {t("FAILED_DEGREE")}{" "}
                      <span style={{ color: "#a94442" }}>*</span>
                    </label>
                    <select
                      {...register("failedExam")}
                      style={{
                        minHeight: "40px",
                        minWidth: "300px",
                        backgroundColor: errors?.failedExam
                          ? "#F8E4E4"
                          : "white",
                        border: errors?.failedExam
                          ? "3px solid #a94442"
                          : "2.5px solid #ccc",
                        padding: "5px",
                        borderRadius: "4px",
                      }}
                    >
                      <option value="" disabled>
                        {t("PLEASE_SELECT")}
                      </option>
                      <option value="true">{t("YES")}</option>
                      <option value="false">{t("NO")}</option>
                    </select>
                  </div>
                  {failedMaster === "true" && (
                    <div className="form-group">
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "20px",
                        }}
                      >
                        <img
                          src={Arrow}
                          style={{
                            width: "20px",
                            height: "15px",
                            marginTop: "17px",
                          }}
                          alt="arrow"
                        ></img>
                        <label>
                          {t("WHICH_COURSE")}{" "}
                          <span style={{ color: "#a94442" }}>*</span>
                        </label>
                      </div>

                      <input
                        placeholder={t("CLOSELY_RELATED_MASTER")}
                        name="uniCourseData2"
                        type="text"
                        {...register("uniCourseData2")}
                        style={{
                          minHeight: "80px",
                          minWidth: "570px",
                          backgroundColor: errors?.uniCourseData2
                            ? "#F8E4E4"
                            : "white",
                          borderColor: errors?.uniCourseData2
                            ? "#a94442"
                            : "#ccc",
                        }}
                      ></input>
                    </div>
                  )}
                </div>
              </div>
              {/* Privacy Statement */}

              <div style={{ marginTop: "60px" }}>
                <p
                  style={{
                    fontSize: "35px",
                    fontWeight: "bold",
                    marginBottom: "20px",
                  }}
                >
                  {t("COMPLETE_AND_TRUTHFUL")}
                </p>
                <div className="line"></div>
                <label
                  style={{
                    display: "flex",
                    gap: "20px",
                    marginTop: "25px",
                    cursor: "pointer",
                    alignItems: "flex-start",
                    position: "relative",
                  }}
                >
                  <input
                    type="checkbox"
                    name="privacyPolicy"
                    disabled={isLocked}
                    {...register("privacyPolicy")}
                    style={{
                      position: "absolute",
                      opacity: 0,
                      width: 0,
                      height: 0,
                    }}
                  />
                  <span
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "8px",
                      border: errors.privacyPolicy
                        ? "2px solid #a94442"
                        : "2px solid #ccc",
                      backgroundColor: privacyPolicyChecked
                        ? "#5CB85C"
                        : "white",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: "22px",
                      boxShadow: "0 1px 2px rgba(0,0,0,0.15)",
                      cursor: isLocked ? "not-allowed" : "pointer",
                      opacity: isLocked ? 0.75 : 1,
                      transition: "all 0.15s ease",
                    }}
                    aria-hidden="true"
                  >
                    {privacyPolicyChecked ? (
                      <span
                        style={{
                          color: "white",
                          fontWeight: 700,
                          fontSize: "18px",
                          lineHeight: 1,
                        }}
                      >
                        ✓
                      </span>
                    ) : null}
                  </span>
                  <div
                    style={{
                      color: errors.privacyPolicy ? "#a94442" : "black",
                      textAlign: "justify",
                      cursor: "pointer",
                    }}
                  >
                    <p>{t("PRIVACY")}</p>
                    <p
                      style={{ marginTop: "20px" }}
                      dangerouslySetInnerHTML={{
                        __html:
                          t("PRIVACY_ONE") +
                          ' <a href="https://www.uni-goettingen.de/en/609454.html" target="_blank" style="color: blue; text-decoration: underline;">' +
                          t("PRIVACY_TWO"),
                      }}
                    />
                  </div>
                </label>
              </div>

              {/* Submit Section */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "80px",
                }}
              >
                <button
                  className="delete-btn"
                  style={{
                    width: "150px",
                    borderRadius: "5px",
                    cursor: "pointer",
                    height: "55px",
                    fontSize: "22px",
                  }}
                  onClick={goBack}
                  type="button"
                >
                  {t("BACK")}
                </button>
                <button
                  style={{ margin: "0px", width: "150px" }}
                  className="continue-btn"
                  type="submit"
                >
                  {t("CONTINUE")}
                </button>
              </div>
            </form>
          </FormProvider>
          {isFormReady && <InputDisabler isDisabled={isLocked} />}
          <SaveDataPopup
            headerText={t("FURTHER_INFO_HEADER")}
            bodyText={bodyText}
            isDialogOpen={isDialogOpen}
            setIsDialogOpen={setIsDialogOpen}
            confirmButtonText={t("CONTINUE_SAVE")}
            cancelButtonText={t("BACK")}
            handleConfirm={handlePopupContinue}
            buttonColor="#5CB85C"
            onConfirm={() => navigate("/applicationPage3")}
          />
        </div>
      </div>
    </div>
  );
};

export default ApplicationPage2;
