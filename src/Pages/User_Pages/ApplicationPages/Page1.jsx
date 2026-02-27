import React, { useState, useEffect, useMemo } from "react";
import { useForm, FormProvider } from "react-hook-form";
import CreateModuleRequirements from "../Courses/CommonComponents/CreateModuleRequirements";
import NavBarUserPages from "../NavBarUserPages/NavBarUserPages";
import HeaderPage from "../Courses/CommonComponents/HeaderPage";
import SaveDataPopup from "../Courses/CommonComponents/SaveDataPopup";
import { useNavigate } from "react-router-dom";
import AddModules from "../Courses/CommonComponents/AddModules";
import AddGermanProficiency from "../Courses/CommonComponents/AddGermanProficiency";
import AddEnglishProficiency from "../Courses/CommonComponents/AddEnglishProficiency";
import AddActivities from "../Courses/CommonComponents/AddActivities";
import { useTranslation } from "react-i18next";
import "react-toastify/dist/ReactToastify.css";
import {
  getModuleRequirements,
  editSkillsData,
} from "../../../Apis/User_Apis/Course_Apis";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToastError } from "../../../contexts/ToastErrorContext";
import { useApplicationForm } from "../../../contexts/ApplicationFormContext";
import { useUniversityData } from "../../../contexts/UniversityData";
import InputDisabler from "../Courses/CommonComponents/InputDisabler";
import { getApplicantPersonalData } from "../../../Apis/User_Apis/ApplicantData_APIs";

const ApplicationPage1 = ({ userId }) => {
  const { applicationId, translatedCourseName } = useApplicationForm();
  const { mappedUniOptions } = useUniversityData();
  const { showToastError, showToastSuccess } = useToastError();
  const { t, i18n } = useTranslation();
  const [skills, setSkills] = useState(null);
  const queryClient = useQueryClient();

  const { data: applicantPersonalData } = useQuery({
    queryKey: ["applicantPersonalData", userId],
    queryFn: () => getApplicantPersonalData(userId),
    enabled: !!userId,
  });

  const uniId = applicantPersonalData?.data?.study_degrees?.[0]?.university_id;
  const uniCountryId = mappedUniOptions.find((u) => u.id === uniId)?.country_id;
  const uniName = mappedUniOptions.find((u) => u.id === uniId)?.uni_name || "";
  console.log(uniId, uniName);

  useEffect(() => {
    if (uniId) {
      localStorage.setItem("initialUniId", uniId);
      localStorage.setItem("initialUniName", uniName);
    }
  }, [uniId, uniName]);

  console.log(applicantPersonalData);

  const application_id = applicationId || localStorage.getItem("applicationId");

  const {
    data: moduleRequirementsResponse,
    isLoading,
    isError,
    error: queryError,
  } = useQuery({
    queryKey: ["moduleRequirements", application_id],
    queryFn: () => getModuleRequirements(application_id),
    enabled: Boolean(application_id),
    staleTime: 0,
    refetchOnMount: "always",
    refetchOnReconnect: "always",
    refetchOnWindowFocus: false,
    retry: 0,
    onError: (err) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        t("FAILED_TO_LOAD") ||
        "Failed to load data";
      showToastError(msg);
    },
  });
  const applicationStatus =
    moduleRequirementsResponse?.data?.application_status;
  const isLocked = !(
    applicationStatus === "Started" || applicationStatus === "In edit"
  );

  useEffect(() => {
    if (moduleRequirementsResponse?.data && mappedUniOptions?.length) {
      const updatedData = moduleRequirementsResponse.data.requirements.map(
        (requirement) => ({
          ...requirement,
          completed_modules: requirement.completed_modules.map((module) => ({
            ...module,
            university_name: (() => {
              const idCandidate =
                module.university_id ??
                module.university__id ??
                module.university_name;

              const hasMatchingId = (val) =>
                mappedUniOptions?.some((u) => String(u.id) === String(val));

              if (idCandidate != null && hasMatchingId(idCandidate)) {
                return idCandidate;
              }

              const nameCandidate =
                module.university__name ?? module.university_name ?? "";
              const byName = mappedUniOptions?.find(
                (u) =>
                  (u.uni_name || "").trim().toLowerCase() ===
                  String(nameCandidate).trim().toLowerCase(),
              );
              if (byName) return byName.id;

              return idCandidate ?? nameCandidate;
            })(),
            country_id: String(
              module.country_id ||
                module.university__country_id ||
                module.university_country_id ||
                "",
            ),
          })),
        }),
      );

      setSkills({
        ...moduleRequirementsResponse.data,
        requirements: updatedData,
      });
    }
  }, [moduleRequirementsResponse?.data, mappedUniOptions]);

  const defaultValues = useMemo(() => {
    if (!skills) return {};

    const defaultValues = {};

    skills.requirements?.forEach((requirement, reqIndex) => {
      defaultValues[`requirement_${reqIndex}_modules`] =
        requirement.completed_modules?.length > 0
          ? requirement.completed_modules
          : [
              {
                module_name: "",
                country_id: String(uniCountryId || ""),
                university_name: uniId || "",
                credits: null,
              },
            ];

      if (requirement.completed_modules?.length > 0) {
        defaultValues[`requirement_${reqIndex}_accepted`] = "true";

        if (requirement.part_show) {
          defaultValues[`requirement_${reqIndex}_part_accepted`] = "true";
        }

        if (requirement.sub_part_show) {
          defaultValues[`requirement_${reqIndex}_sub_part_accepted`] = "true";
        }
      } else {
        defaultValues[`requirement_${reqIndex}_accepted`] = "";
        defaultValues[`requirement_${reqIndex}_part_accepted`] = "";
        defaultValues[`requirement_${reqIndex}_sub_part_accepted`] = "";
      }
    });

    const activityOther =
      skills.activities_other ||
      skills.activity_other ||
      skills.activitiesOther ||
      "";
    defaultValues["activities_other"] = activityOther;

    const activitiesDefaults = {};
    (skills.activities_list || []).filter(Boolean).forEach((activity) => {
      const saved = (skills.saved_activities || []).find(
        (s) => String(s?.activity_type_id) === String(activity?.id),
      );
      activitiesDefaults[activity.id] = saved
        ? saved?.selected
          ? "true"
          : "false"
        : "";
    });
    defaultValues["activities"] = activitiesDefaults;

    defaultValues["german_proficiency"] = skills.german_proficiency_id || "";
    defaultValues["english_proficiency"] = skills.english_proficiency_id
      ? [skills.english_proficiency_id]
      : [""];

    return defaultValues;
  }, [skills, uniId, uniCountryId]);

  const methods = useForm({
    defaultValues,
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const {
    handleSubmit,
    formState: { errors },
    reset,
    setError,
    watch,
    clearErrors,
  } = methods;

  useEffect(() => {
    if (skills && Object.keys(defaultValues).length > 0) {
      reset(defaultValues);
    }
  }, [skills, defaultValues, reset]);

  const navigate = useNavigate();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Scroll to error
  const scrollToError = (errors) => {
    const errorFields = Object.keys(errors);
    console.log(errors, "errors");

    if (errorFields.length === 0) return;

    const firstRequirementError = errorFields.find((field) =>
      field.includes("requirement"),
    );

    if (firstRequirementError) {
      const reqIndex = firstRequirementError.match(/requirement_(\d+)/)?.[1];
      if (reqIndex) {
        const element = document.getElementById(
          `requirement-section-${reqIndex}`,
        );
        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
      }
    }

    showToastError(t("REQUIRED_FIELDS"));
  };

  const scrollToElement = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const transformFormDataForBackend = (formData) => {
    const toNumberStrict = (v) => Number(v);
    if (!skills?.requirements) {
      console.error("Required skills data is not available");
      return null;
    }

    const buildBaseStructure = () => ({
      id: skills.id || "",
      application_id: skills.application_id,
      original: true,
<<<<<<< HEAD
=======
      //   editor_id: skills.editor_id || "",
>>>>>>> 1d26248 (Updated latest code)
      german_proficiency: formData.german_proficiency || "",
      english_proficiency: formData.english_proficiency?.[0] || "",
      completed_modules: [],
    });

    const transformedData = buildBaseStructure();

    if (Boolean(skills?.activities)) {
      const activitiesMap = formData.activities || {};
      transformedData.saved_activities = (skills.activities_list || [])
        .filter(Boolean)
        .map((a) => ({
          activity_type_id: a.id,
          selected: String(activitiesMap?.[a.id] ?? "false") === "true",
        }));
      transformedData.activities_other = formData.activities_other || "";
    }

    // Process module requirements
    skills.requirements?.forEach((requirement, index) => {
      const modules = formData[`requirement_${index}_modules`] || [];

      modules.forEach((module) => {
        if (module.module_name || module.credits) {
          transformedData.completed_modules.push({
            id: module.id || "",
            module_name: module.module_name,
            last_edited: new Date().toISOString(),
            creator_id: userId,
            credits: toNumberStrict(module.credits),
            university_id: module.university_name,
            country_id: module.country_id,
            requirement_id: requirement.id,
            requirement_accepted:
              formData[`requirement_${index}_accepted`] === "true",
            requirement_part_accepted:
              formData[`requirement_${index}_part_accepted`] === "true",
            requirement_sub_part_accepted:
              formData[`requirement_${index}_sub_part_accepted`] === "true",
          });
        }
      });
    });

    return transformedData;
  };

  const [popupBodyText, setPopupBodyText] = useState([]);

  const getLocalizedRequirementName = (req) =>
    req?.[`name_${i18n.language}`] || req?.name_de || req?.name_en || "";

  const buildCreditSummaries = (formData) =>
    skills.requirements.map((req, idx) => {
      const modules = formData[`requirement_${idx}_modules`] || [];
      // coerce to numbers here:
      const total = modules.reduce(
        (sum, m) => sum + (Number(m.credits) || 0),
        0,
      );
      return (
        <p style={{ fontSize: "22px" }} key={req.id}>
          {t("CREDIT_SUMMARY1")}
          <strong>{getLocalizedRequirementName(req)}</strong>
          {t("CREDIT_SUMMARY2")}
          <strong>
            {total}
            {t("CREDIT_SUMMARY3")}
          </strong>
          {t("CREDIT_SUMMARY4")}
          <strong>
            {req.credits}
            {t("CREDIT_SUMMARY3")}
          </strong>
          .
        </p>
      );
    });

  const saveMutation = useMutation({
    mutationFn: editSkillsData,
    onSuccess: (_response, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["moduleRequirements", application_id],
      });
      showToastSuccess(t("DATA_SAVED"));
    },
    throwOnError: false,
    onError: (error) => {
      showToastError(t("SUBMIT_FAILED") + error.message);
      const apiMsg =
        error?.response?.data?.message || error?.message || t("SUBMIT_FAILED");
      showToastError(apiMsg);
      const errs = Array.isArray(error?.response?.data?.errors)
        ? error.response.data.errors
        : error?.response?.data?.errors
          ? [error.response.data.errors]
          : [];
      errs.filter(Boolean).forEach((e) => showToastError(String(e)));
    },
  });

  const saveSkills = async (formData) => {
    try {
      const transformedData = transformFormDataForBackend(formData);

      console.log("Transformed Data for Backend:", transformedData);

      if (!transformedData) return false;

      await saveMutation.mutateAsync(transformedData);

      return true;
    } catch (error) {
      console.error("Submit error:", error);
      return false;
    }
  };

  const isValidCredits = (v) => {
    if (v === undefined || v === null) return false;
    const n = Number(v);
    return Number.isFinite(n) && n > 0;
  };

  const validateModuleCredits = (formData) => {
    if (!skills?.requirements) return true;
    let hasError = false;

    skills.requirements.forEach((req, reqIndex) => {
      const modules = formData[`requirement_${reqIndex}_modules`] || [];
      modules.forEach((mod, modIndex) => {
        if (!isValidCredits(mod?.credits)) {
          hasError = true;
          methods.setError(
            `requirement_${reqIndex}_modules.${modIndex}.credits`,
            {
              type: "manual",
              message: t("CREDITS_REQUIRED_VALID"),
            },
          );

          // surface a toast
          showToastError(
            `${t("CREDITS_REQUIRED_VALID")} - ${t("REQUIREMENT")} ${
              reqIndex + 1
            }, ${t("MODULE")} ${modIndex + 1}`,
          );
        }
      });
    });

    if (hasError) {
      const firstErrReq = skills.requirements.findIndex((req, reqIndex) => {
        const modules = formData[`requirement_${reqIndex}_modules`] || [];
        return modules.some((m) => !isValidCredits(m?.credits));
      });
      if (firstErrReq >= 0) {
        const el = document.getElementById(
          `requirement-section-${firstErrReq}`,
        );
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    return !hasError;
  };

  // onSubmit
  const onSubmit = async (formData) => {
    console.log("Form Data before transformation:", formData);
    let hasErrors = false;

    const germanSelected = watch("german_proficiency") || "";
    const englishProficiency = watch("english_proficiency") || {};
    const englishSelected = englishProficiency[0] || "";

    if (skills?.german_proficiency && !formData.german_proficiency) {
      setError("german_proficiency", {
        type: "manual",
        message: t("GERMAN_PROFICIENCY_REQUIRED"),
      });
      scrollToElement("germanSelect");
      showToastError(t("GERMAN_PROFICIENCY_REQUIRED"));
      hasErrors = true;
    }

    if (skills?.english_proficiency && !formData.english_proficiency?.[0]) {
      setError("english_proficiency.0", {
        type: "manual",
        message: t("ENGLISH_PROFICIENCY_REQUIRED"),
      });
      scrollToElement("englishSelect");
      showToastError(t("ENGLISH_PROFICIENCY_REQUIRED"));
      hasErrors = true;
    }

    // Validation: Ensure that either German OR English proficiency is selected
    if (Boolean(skills?.german_or_english_proficiency)) {
      if (!germanSelected && !englishSelected) {
        setError("german_proficiency", {
          type: "manual",
          message: t("GERMAN_OR_ENGLISH_PROFICIENCY_REQUIRED"),
        });

        setError("english_proficiency.0", {
          type: "manual",
          message: t("GERMAN_OR_ENGLISH_PROFICIENCY_REQUIRED"),
        });

        showToastError(t("GERMAN_OR_ENGLISH_PROFICIENCY_REQUIRED"));
        hasErrors = true;
      } else {
        clearErrors("german_proficiency");
        clearErrors("english_proficiency.0");
      }
    }

    const creditsOk = validateModuleCredits(formData);
    if (hasErrors || !creditsOk) {
      return;
    }

    const creditParagraphs = buildCreditSummaries(formData);
    const newBody = [
      <p>{t("SKILL_SAVED_BODY1")}</p>,
      ...creditParagraphs,
      <p>{t("SKILL_SAVED_BODY2")}</p>,
    ];
    setPopupBodyText(newBody);
    console.log(formData);

    console.log("Form Data sending to backend:", formData);
    const saveSuccessful = await saveSkills(formData);
    if (saveSuccessful) {
      const creditParagraphs = buildCreditSummaries(formData);
      const newBody = [
        <p key="body1">{t("SKILL_SAVED_BODY1")}</p>,
        ...creditParagraphs,
        <p key="body2">{t("SKILL_SAVED_BODY2")}</p>,
      ];
      setPopupBodyText(newBody);
      setIsDialogOpen(true);
    }
  };

  // onError
  const onError = (errors) => {
    scrollToError(errors);
    if (errors.german_proficiency) {
      console.log("German proficiency error detected");
      scrollToElement("germanSelect");
      showToastError(
        errors.german_proficiency.message || t("GERMAN_PROFICIENCY_REQUIRED"),
      );
      return; // Stop after first error
    }

    if (errors.english_proficiency?.[0]) {
      console.log("English proficiency error detected");
      scrollToElement("englishSelect");
      showToastError(
        errors.english_proficiency?.[0].message ||
          t("ENGLISH_PROFICIENCY_REQUIRED"),
      );
      return;
    }
    if (Object.keys(errors).some((key) => key.includes("requirement"))) {
      showToastError(t("REQUIRED_FIELDS"));
    }
  };

  // Popup continue
  const handlePopupContinue = () => {
    setIsDialogOpen(false);
    queryClient.invalidateQueries({
      queryKey: ["moduleRequirements", application_id],
    });
    navigate("/user/course/App_page2");
  };

  const headerText = `${t("APPLICATION_HEADER")} ${translatedCourseName}`;
  const isFormReady = skills && Object.keys(defaultValues).length > 0;
  if (isLoading || !mappedUniOptions?.length || !isFormReady) {
    return (
      <div>
        <LoadingAnimation />
      </div>
    );
  }

  if (isError) {
    return (
      <div
        style={{
          margin: "16px auto",
          maxWidth: 900,
          padding: "12px 16px",
          border: "2px solid #a94442",
          background: "#F8E4E4",
          borderRadius: 8,
          color: "#a94442",
          fontSize: 16,
        }}
      >
        {queryError?.response?.data?.message || t("FAILED_TO_LOAD")}
      </div>
    );
  }

  return (
    <div>
      <NavBarUserPages
        key={application_id}
        applicationStatus={applicationStatus}
        page="1"
      />

      <HeaderPage
        headerText={headerText}
        backPath="/user/course"
        homeButton={true}
      ></HeaderPage>

      {/* Provide form methods via context */}
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <div className="module-container">
            <div className="component-container">
              <p
                style={{
                  fontSize: "35px",
                  fontWeight: "bold",
                  marginBottom: "20px",
                }}
              >
                {t("SKILLS_HEADER")}
              </p>
              {Boolean(
                skills?.[`skills_text_${i18n.language}`] ||
                skills?.skills_text_de,
              ) && (
                <p
                  style={{ margin: "30px 0px 30px 0px", fontSize: "22px" }}
                  dangerouslySetInnerHTML={{
                    __html:
                      skills?.[`skills_text_${i18n.language}`] ||
                      skills?.skills_text_de ||
                      "",
                  }}
                ></p>
              )}
              <div className="subtle-line"></div>

              {/* Iterate over requirements */}
              {skills?.requirements?.map((req, reqIndex) => (
                <React.Fragment key={req.id}>
                  <CreateModuleRequirements
                    data={req}
                    reqIndex={reqIndex}
                    prefix={`requirement_${reqIndex}`}
                    errors={errors}
                  />
                  <AddModules name={`requirement_${reqIndex}_modules`} />
                </React.Fragment>
              ))}

              {/* Additional sections for German, English proficiency, etc. */}
              {skills?.german_or_english_proficiency ? (
                <div>
                  <AddEnglishProficiency
                    name="english_proficiency"
                    index={0}
                    application_form_id={skills.id}
                  />
                  <AddGermanProficiency
                    name="german_proficiency"
                    application_form_id={skills.id}
                  />
                </div>
              ) : (
                <>
                  {skills?.english_proficiency && (
                    <AddEnglishProficiency
                      name="english_proficiency"
                      index={0}
                      application_form_id={skills.id}
                    />
                  )}
                  {skills?.german_proficiency && (
                    <AddGermanProficiency
                      name="german_proficiency"
                      application_form_id={skills.id}
                    />
                  )}
                </>
              )}

              {Boolean(skills?.activities) && (
                <AddActivities
                  activitiesList={skills.activities_list || []}
                  activitiesTextHtml={
                    skills?.[`activities_text_${i18n.language}`] ||
                    skills?.activities_text_de ||
                    ""
                  }
                />
              )}

              <div className="center-button">
                <button
                  style={{ width: "260px", fontSize: "22px" }}
                  className="continue-btn"
                  type="submit"
                >
                  {t("CONTINUE_SAVE")}
                </button>
              </div>
            </div>
          </div>
        </form>
      </FormProvider>
      <InputDisabler isDisabled={isLocked} />

      {/* Save Data Popup */}
      <SaveDataPopup
        headerText={t("SKILL_SAVED_HEADER")}
        bodyText={popupBodyText}
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
        navPath="/applicationPage2"
        handleConfirm={handlePopupContinue}
        confirmButtonText={t("CONTINUE")}
        cancelButtonText={t("BACK")}
        buttonColor="#5bc0de"
      />
    </div>
  );
};

export default ApplicationPage1;
