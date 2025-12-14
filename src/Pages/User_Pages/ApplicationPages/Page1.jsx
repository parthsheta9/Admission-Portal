import React, { useState, useEffect, useMemo } from "react";
import { useForm, FormProvider } from "react-hook-form";
import AddInternships from "../Courses/CommonComponents/AddInternships";
import CreateModuleRequirements from "../Courses/CommonComponents/CreateModuleRequirements";
import AddModules from "../Courses/CommonComponents/AddModules";
import AddWorkExperiences from "../Courses/CommonComponents/AddWorkExperiences";
import NavBarUserPages from "../NavBarUserPages/NavBarUserPages";
import HeaderPage from "../Courses/CommonComponents/HeaderPage";
import SaveDataPopup from "../Courses/CommonComponents/SaveDataPopup";
import { useNavigate } from "react-router-dom";
import AddStuddyAbroad from "../Courses/CommonComponents/AddStuddyAbroad";
import AddGermanProficiency from "../Courses/CommonComponents/AddGermanProficiency";
import AddEnglishProficiency from "../Courses/CommonComponents/AddEnglishProficiency";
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

const ApplicationPage1 = ({ userId }) => {
  const { applicationId, translatedCourseName } = useApplicationForm();
  const { mappedUniOptions } = useUniversityData();
  const { showToastError, showToastSuccess } = useToastError();
  const { t, i18n } = useTranslation();
  const [skills, setSkills] = useState(null);
  const queryClient = useQueryClient();

  const applicantPersonalData = queryClient.getQueryData([
    "applicantPersonalData",
    userId,
  ]);

  const uniId = applicantPersonalData?.data?.study_degrees?.[0]?.university_id;
  const uniName = mappedUniOptions.find((u) => u.id === uniId)?.uni_name || "";

  if (uniId) {
    localStorage.setItem("initialUniId", uniId);
    localStorage.setItem("initialUniName", uniName);
  }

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
          completed_modules: requirement.completed_modules.map((module) => {
            // ✅ Ensure university_name exists by mapping from university__name
            const universityId =
              module.university_name || module.university__name;

            const universityObject = mappedUniOptions.find(
              (uni) => String(uni.id) === String(universityId)
            );

            return {
              ...module,
              university_name: universityObject
                ? universityObject.uni_name
                : universityId, // Keep ID if not found
            };
          }),
        })
      );

      console.log(moduleRequirementsResponse?.data, "");
      console.log(skills);
      setSkills({
        ...moduleRequirementsResponse.data,
        requirements: updatedData,
      });
    }
  }, [moduleRequirementsResponse?.data, mappedUniOptions]);

  // Build default values dynamically from skills data
  const defaultValues = useMemo(() => {
    if (!skills) return {};

    const defaultValues = {};

    skills.requirements?.forEach((requirement, reqIndex) => {
      // Set the modules
      defaultValues[`requirement_${reqIndex}_modules`] =
        requirement.completed_modules?.length > 0
          ? requirement.completed_modules
          : [{ module_name: "", university__name: "", credits: null }];

      // If there are completed modules, set all acceptance fields to true
      if (requirement.completed_modules?.length > 0) {
        defaultValues[`requirement_${reqIndex}_accepted`] = "true";

        // Only set part and sub-part if they are shown in the requirement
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

    defaultValues["studies_abroad"] = skills.studies_abroad || [
      {
        id: "",
        university_id: "",
        faculty_name: "",
        city: "",
        country_id: "",
        duration: "",
        mandatory: false,
      },
    ];

    defaultValues["internships"] =
      skills.internships?.length > 0
        ? skills.internships
        : [
            {
              company_name: "",
              industry_id: "",
              department_id: "",
              city: "",
              country_id: "",
              duration: "",
              description: "",
            },
          ];

    defaultValues["training"] = skills.trainings?.[0] || {
      id: "",
      type_id: "",
      company_name: "",
      industry_id: "",
      department_id: "",
      duration: "",
      city: "",
      country_id: "",
    };

    defaultValues["work_experience"] =
      skills.experiences && skills.experiences.length > 0
        ? skills.experiences.map((exp) => ({
            id: exp.id || "",
            company_name: exp.company_name || "",
            industry_id: exp.industry_id || "",
            department_id: exp.department_id || "",
            duration: exp.duration || "",
            city: exp.city || "",
            country_id: exp.country_id || "",
            description: exp.description || "",
          }))
        : [
            {
              id: "",
              company_name: "",
              industry_id: "",
              department_id: "",
              duration: "",
              city: "",
              country_id: "",
              description: "",
            },
          ];

    defaultValues["interests"] = skills.interests || "";
    defaultValues["german_proficiency"] = skills.german_proficiency_id || "";
    defaultValues["english_proficiency"] = skills.english_proficiency_id
      ? [skills.english_proficiency_id]
      : [""];

    return defaultValues;
  }, [skills]);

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
      field.includes("requirement")
    );

    if (firstRequirementError) {
      const reqIndex = firstRequirementError.match(/requirement_(\d+)/)?.[1];
      if (reqIndex) {
        const element = document.getElementById(
          `requirement-section-${reqIndex}`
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

    const isEmpty = (value) => {
      if (value == null) return true;
      if (typeof value === "string") return value.trim() === "";
      if (typeof value === "object") {
        return Object.values(value).every((v) => isEmpty(v));
      }
      return false;
    };

    const isEmptyArray = (array) => {
      if (!Array.isArray(array) || array.length === 0) return true;
      return array.every((item) => isEmpty(item));
    };

    const buildBaseStructure = () => ({
      id: skills.id || "",
      application_id: skills.application_id,
      original: true,
      editor_id: skills.editor_id || "",
      german_proficiency: formData.german_proficiency || "",
      english_proficiency: formData.english_proficiency?.[0] || "",
      completed_modules: [],
      studies_abroad: [],
      internships: [],
      trainings: [],
      experiences: [],
    });

    const transformedData = buildBaseStructure();

    if (!isEmptyArray(formData.studies_abroad)) {
      transformedData.studies_abroad = formData.studies_abroad
        .filter((study) => !isEmpty(study))
        .map((study) => ({
          id: study.id || "",
          university_id: study.university_id,
          faculty_name: study.faculty_name,
          city: study.city,
          country_id: study.country_id,
          duration: study.duration,
          mandatory: study.mandatory,
        }));
    }

    if (!isEmptyArray(formData.internships)) {
      transformedData.internships = formData.internships
        .filter((internship) => !isEmpty(internship))
        .map((internship) => ({
          id: internship.id || "",
          company_name: internship.company_name,
          industry_id: internship.industry_id,
          department_id: internship.department_id,
          city: internship.city,
          country_id: internship.country_id,
          duration: internship.duration,
          description: internship.description,
        }));
    }

    if (!isEmptyArray(formData.work_experience)) {
      transformedData.experiences = formData.work_experience
        .filter((experience) => !isEmpty(experience))
        .map((experience) => ({
          id: experience.id || "",
          company_name: experience.company_name,
          branch: experience.branch,
          activity: experience.activity,
          city: experience.city,
          country_id: experience.country_id,
          duration: experience.duration,
          description: experience.description,
        }));
    }

    if (!isEmpty(formData.training)) {
      transformedData.trainings = [
        {
          id: formData.training_id || "",
          type_id: formData.training.type_id,
          company_name: formData.training.company_name,
          industry_id: formData.training.industry_id,
          department_id: formData.training.department_id,
          duration: formData.training.duration,
          city: formData.training.city,
          country_id: formData.training.country_id,
        },
      ];
    }

    // Process module requirements
    skills.requirements?.forEach((requirement, index) => {
      const modules = formData[`requirement_${index}_modules`] || [];

      modules.forEach((module) => {
        if (!isEmpty(module)) {
          const universityObject = mappedUniOptions.find(
            (uni) => uni.id === module.university_name
          );

          // ✅ If found, use the name, otherwise, keep the input value
          const universityName = universityObject
            ? universityObject.uni_name
            : module.university_name;

          transformedData.completed_modules.push({
            id: module.id || "",
            module_name: module.module_name,
            last_edited: new Date().toISOString(),
            creator_id: userId,
            credits: toNumberStrict(module.credits),
            university__name: universityName,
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

  const buildCreditSummaries = (formData) =>
    skills.requirements.map((req, idx) => {
      const modules = formData[`requirement_${idx}_modules`] || [];
      // coerce to numbers here:
      const total = modules.reduce(
        (sum, m) => sum + (Number(m.credits) || 0),
        0
      );
      return (
        <p style={{ fontSize: "22px" }} key={req.id}>
          {t("CREDIT_SUMMARY1")}
          <strong>{req.name_de}</strong>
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

  const Page2Data = async (formData, showPopup = false) => {
    try {
      const transformedData = transformFormDataForBackend(formData);

      console.log(transformedData);

      if (!transformedData) return;
      await saveMutation.mutateAsync(transformedData);
    } catch (error) {
      console.error("Submit error:", error);
      showToastError(t("FAILED_SUBMITION_TRY_AGAIN"));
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
            }
          );

          // surface a toast
          showToastError(
            `${t("CREDITS_REQUIRED_VALID")} - ${t("REQUIREMENT")} ${
              reqIndex + 1
            }, ${t("MODULE")} ${modIndex + 1}`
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
          `requirement-section-${firstErrReq}`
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
    if (!creditsOk) return;

    if (hasErrors) return;

    const creditParagraphs = buildCreditSummaries(formData);
    const newBody = [
      <p>{t("SKILL_SAVED_BODY1")}</p>,
      ...creditParagraphs,
      <p>{t("SKILL_SAVED_BODY2")}</p>,
    ];
    setPopupBodyText(newBody);
    console.log(formData);

    console.log("Form Data sending to backend:", formData);
    await Page2Data(formData);
    setIsDialogOpen(true);
  };

  // onError
  const onError = (errors) => {
    scrollToError(errors);
    if (errors.german_proficiency) {
      console.log("German proficiency error detected");
      scrollToElement("germanSelect");
      showToastError(
        errors.german_proficiency.message || t("GERMAN_PROFICIENCY_REQUIRED")
      );
      return; // Stop after first error
    }

    if (errors.english_proficiency?.[0]) {
      console.log("English proficiency error detected");
      scrollToElement("englishSelect");
      showToastError(
        errors.english_proficiency?.[0].message ||
          t("ENGLISH_PROFICIENCY_REQUIRED")
      );
      return;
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

  const headerText = `${t("COURSE_HEADER")} ${translatedCourseName}`;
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
      <NavBarUserPages applicationStatus={applicationStatus} page="1" />

      <HeaderPage
        headerText={headerText}
        backPath="/user/course"
        homeButton={true}
        hideLogout={false}
      ></HeaderPage>

      {/* Provide form methods via context */}
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <div className="module-container">
            <div className="component-container">
              <b style={{ marginTop: "20px", fontSize: "25px" }}>
                {t("SKILLS_HEADER")}
              </b>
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
                  <AddModules
                    name={`requirement_${reqIndex}_modules`}
                    Page2Data={Page2Data}
                  />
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

              {skills?.internship && <AddInternships name="internships" />}
              {skills?.work_experience && (
                <AddWorkExperiences name1="training" name2="work_experience" />
              )}
              {skills?.study_abroad && (
                <AddStuddyAbroad name="studies_abroad" />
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
