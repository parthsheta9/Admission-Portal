import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useForm, FormProvider } from "react-hook-form";
import NavBarUserPages from "../NavBarUserPages/NavBarUserPages";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import SaveDataPopup from "../Courses/CommonComponents/SaveDataPopup";
import HeaderPage from "../Courses/CommonComponents/HeaderPage";
import AddEnglishProficiency from "../Courses/CommonComponents/AddEnglishProficiency";
import { toast, ToastContainer } from "react-toastify";
import {
  getfurtherInformationData,
  editFurtherInformationData,
} from "../../../Apis/User_Apis/Course_Apis";
import { useMutation } from "@tanstack/react-query";

const ApplicationPage2 = ({}) => {
  const methods = useForm({
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      english_proficiency: {}, // Initialize as an empty object
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
    setValue,
    watch,
  } = methods;

  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const goBack = () => {
    navigate(-1);
  };
  const successfulCompMaster = watch("successfulCompletion");
  const failedMaster = watch("failedExam");
  const [isDialogOpen, setIsDialogOpen] = useState(false); // Controls SaveDataPopup visibility
  const [englishProficiencyState, setEnglishProficiencyState] = useState({});

  const application_id = "e678b920-7275-4fd5-b20f-79e10a48cbf4";

  const {
    data: furtherInformationDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["furtherInformationData", application_id],
    queryFn: () => getfurtherInformationData(application_id),
    enabled: Boolean(application_id),
  });

  const mutation = useMutation({
    mutationFn: editFurtherInformationData,
    onSuccess: () => {
      toast.success("Data saved successfully!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progressClassName: "custom-progress-bar",
        style: {
          backgroundColor: "green",
          color: "white",
          fontWeight: "bold",
          width: "100%",
          "--toastify-icon-color-error": "white",
        },
      });
      setIsDialogOpen(true);
    },
    onError: (error) => {
      console.error("🛑 Error submitting application:", error);

      // Extracting error details
      let errorMessage = "Failed to submit application. Please try again.";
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
          error.request
        );
        errorMessage =
          "Network error: Unable to reach the server. Check your internet connection.";
      } else {
        // Other unexpected errors
        console.error("📌 Unexpected error:", error.message);
        errorMessage = `Unexpected error: ${error.message}`;
      }

      // Displaying detailed error message in toast
      toast.error(errorMessage, {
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

  useEffect(() => {
    if (furtherInformationDataResponse?.data) {
      console.log("API Response:", furtherInformationDataResponse?.data);

      const data = furtherInformationDataResponse.data;
      if (data.declarations) {
        setValue(
          "uniCourseData1",
          data.declarations.finished_related_master_program_details || ""
        );

        setValue(
          "successfulCompletion",
          data.declarations.finished_related_master_program ? "true" : ""
        );
        setValue(
          "failedExam",
          data.declarations.failed_related_program ? "true" : ""
        );

        setValue(
          "uniCourseData2",
          data.declarations.failed_related_program_details || ""
        );

        setValue("privacyPolicy", data.declarations.privacy_statement);
      }
    }
  }, [furtherInformationDataResponse?.data, setValue]);

  const handleEnglishProficiencyChange = (index, value) => {
    setEnglishProficiencyState((prev) => ({
      ...prev,
      [index]: value,
    }));
  };

  const parseDescriptionWithLinks = (description) => {
    return description.replace(
      /(https?:\/\/[^\s]+)/g,
      '<a href="$1" target="_blank" rel="noopener noreferrer" style="color: blue; text-decoration: underline;">$1</a>'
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
        message: "This field is required",
      });
      errors.push("Please answer the successful completion question.");
    }

    if (!data.doubleDegreeDecision) {
      setError("doubleDegreeDecision", {
        type: "manual",
        message: "This field is required",
      });
      errors.push("Please answer the Double Degree question.");
    }

    if (!data.failedExam) {
      setError("failedExam", {
        type: "manual",
        message: "This field is required",
      });
      errors.push("Please answer the failed exam question.");
    }

    furtherInformationDataResponse?.data?.double_degree_applications?.settings?.forEach(
      (program, index) => {
        if (
          data.doubleDegreeDecision?.[index] === "true" &&
          !englishProficiencyState[index]
        ) {
          setError(`english_proficiency.${index}`, {
            type: "manual",
            message: "English proficiency is required for this selection.",
          });
          errors.push(
            `English proficiency is required for program ${index + 1}.`
          );
        }
      }
    );

    if (data.successfulCompletion === "true" && !data.uniCourseData1) {
      setError("uniCourseData1", {
        type: "manual",
        message: "This field is required",
      });
      errors.push(
        "Please enter details about your previous completed master's degree."
      );
    }

    if (data.failedExam === "true" && !data.uniCourseData2) {
      setError("uniCourseData2", {
        type: "manual",
        message: "This field is required",
      });
      errors.push("Please enter details about your failed master's program.");
    }

    if (errors.length > 0) {
      errors.forEach((error, index) => {
        setTimeout(() => {
          toast.error(error);
        }, index * 100);
      });
      return false; // 🚨 Fix: Return `false` when validation fails
    }

    return true; // ✅ Return `true` when validation passes
  };

  const bodyText = [<p>Are you sure about saving the Application?</p>];

  const handlePopupContinue = () => {
    setIsDialogOpen(false);
    navigate("user/course/App_page3");
  };

  const onSubmit = (data) => {
    if (!handleValidation(data)) return;

    const transformedData = {
      id: furtherInformationDataResponse?.data?.id,
      status: furtherInformationDataResponse?.data?.status,
      double_degree_applications: {
        data: furtherInformationDataResponse?.data?.double_degree_applications?.settings?.map(
          (program, index) => ({
            application_id: application_id,
            double_degree_id: program.id,
            applied: data.doubleDegreeDecision?.[index] === "true",
            priority: data.priority?.[index] || null,
            language_proficiency_id: data.english_proficiency?.[index] || "",
          })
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
    mutation.mutate(transformedData);
  };

  if (isLoading) return <LoadingAnimation />;
  if (isError)
    return (
      <p style={{ color: "red", textAlign: "center" }}>
        Error loading data. Please try again.
      </p>
    );

  return (
    <div>
      <NavBarUserPages
        editProfile="/user/edit-profile"
        Nav1="/user/course/App_page1/"
        MortarBoard=""
        University="#8AB8CF"
        Folder="#C8C8C8"
      />
      <HeaderPage headerText="ONLINE APPLICATION FORM FOR THE MASTER'S PROGRAM IN FINANCE, ACCOUNTING, AND TAXES" />

      <div
        className="module-container"
        style={{ marginBottom: "50px", marginTop: "50px" }}
      >
        <div className="component-container">
          <FormProvider {...methods}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              style={{ marginBottom: "120px" }}
            >
              <p style={{ fontSize: "40px", fontWeight: "bold" }}>
                Double Degree Program
              </p>
              <div className="line"></div>
              {furtherInformationDataResponse?.data?.double_degree_applications?.settings?.map(
                (programInfo, index) => {
                  const doubleDegreeSelected = watch(
                    `doubleDegreeDecision.${index}`
                  );

                  return (
                    <div key={programInfo.id} className="p-4 border-b">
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
                        <label>{t("DOUBLE_DEGREE_APPLY")}</label>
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
                              : "2.5px solid #696969",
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

                        <label>{t("SEMESTER")}</label>
                        <input value={programInfo.semester_type} disabled />

                        {/* Priority Input - Only required when "Yes" is selected */}
                        {doubleDegreeSelected === "true" && (
                          <>
                            <label>{t("PRIORITY")}</label>
                            <input
                              type="number"
                              {...register(`priority.${index}`, {
                                required:
                                  doubleDegreeSelected === "true"
                                    ? "Priority is required."
                                    : false,
                              })}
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
                                  : "2.5px solid #696969",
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

                      {programInfo.english_proficiency &&
                        doubleDegreeSelected === "true" && (
                          <AddEnglishProficiency
                            key={`english-prof-${index}`}
                            index={index}
                            value={englishProficiencyState[index] || ""}
                            onChange={(value) =>
                              handleEnglishProficiencyChange(index, value)
                            }
                          />
                        )}

                      <div
                        style={{ margin: "40px 0px 40px 0px" }}
                        className="line"
                      ></div>
                    </div>
                  );
                }
              )}

              {/* Further Mandatory Information */}
              <div style={{ marginTop: "30px" }}>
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
                    <label>{t("DEGREE_COMPLETE")}</label>
                    <select
                      {...register("successfulCompletion")}
                      style={{
                        borderColor: "#696969",
                        borderRadius: "2.5px",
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
                          src="http://134.76.17.234/img/arrow.png"
                          style={{
                            width: "20px",
                            height: "15px",
                            marginTop: "17px",
                          }}
                          alt="arrow"
                        ></img>
                        <label>{t("WHICH_COURSE")}</label>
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
                            : "#696969",
                        }}
                      ></input>
                      {errors.uniCourseData1 && (
                        <p style={{ color: "#a94442" }}>
                          {errors.uniCourseData1.message}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Failed Master's Program */}

                <div>
                  <div className="form-group">
                    <label>{t("FAILED_DEGREE")}</label>
                    <select
                      {...register("failedExam")}
                      style={{
                        borderColor: "#696969",
                        borderRadius: "2.5px",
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
                          src="http://134.76.17.234/img/arrow.png"
                          style={{
                            width: "20px",
                            height: "15px",
                            marginTop: "17px",
                          }}
                          alt="arrow"
                        ></img>
                        <label>{t("WHICH_COURSE")}</label>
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
                            : "#696969",
                        }}
                      ></input>
                      {errors.uniCourseData2 && (
                        <p style={{ color: "#a94442" }}>
                          {errors.uniCourseData2.message}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
              {/* Privacy Statement */}
              {furtherInformationDataResponse?.data?.declarations
                ?.privacy_statement && (
                <div style={{ marginTop: "30px" }}>
                  <p
                    style={{
                      fontSize: "35px",
                      fontWeight: "bold",
                      marginBottom: "20px",
                    }}
                  >
                    Complete and truthful information
                  </p>
                  <div className="line"></div>
                  <div
                    style={{
                      display: "flex",
                      gap: "20px",
                      marginTop: "25px",
                    }}
                  >
                    <input
                      type="checkbox"
                      name="privacyPolicy"
                      {...register("privacyPolicy")}
                      style={{
                        minWidth: "20px",
                        height: "30px",
                      }}
                    ></input>
                    <p
                      style={{
                        color: errors.privacyPolicy ? "#a94442" : "black",
                        textAlign: "justify",
                      }}
                    >
                      {t("PRIVACY")}
                      <div>
                        <p
                          style={{
                            marginTop: "20px",
                          }}
                          dangerouslySetInnerHTML={{
                            __html: t("PRIVACY_TWO"),
                          }}
                        />
                      </div>
                    </p>
                  </div>

                  {errors.privacyPolicy && (
                    <p style={{ color: "#a94442" }}>
                      {errors.privacyPolicy.message}
                    </p>
                  )}
                </div>
              )}
              {/* Submit Section */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "50px",
                }}
              >
                <button
                  className="delete-btn"
                  style={{
                    width: "100px",
                    height: "50px",
                    borderRadius: "5px",
                  }}
                  onClick={goBack}
                  type="button"
                >
                  Back
                </button>
                <button
                  style={{ margin: "0px", width: "210px" }}
                  className="continue-btn"
                  type="submit"
                >
                  {t("CONTINUE_SAVE")}
                </button>
              </div>
            </form>
          </FormProvider>
          <SaveDataPopup
            headerText="Save Application?"
            bodyText={bodyText}
            isDialogOpen={isDialogOpen}
            setIsDialogOpen={setIsDialogOpen}
            confirmButtonText="Continue"
            cancelButtonText="Cancel"
            handleConfirm={handlePopupContinue}
            buttonColor="#5CB85C"
            onConfirm={() => navigate("/applicationPage3")}
          />
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default ApplicationPage2;
