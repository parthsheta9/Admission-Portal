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
import AddExternalActivities from "../Courses/CommonComponents/AddExternalActivities";
import AddStuddyAbroad from "../Courses/CommonComponents/AddStuddyAbroad";
import AddGermanProficiency from "../Courses/CommonComponents/AddGermanProficiency";
import AddEnglishProficiency from "../Courses/CommonComponents/AddEnglishProficiency";
import { useTranslation } from "react-i18next";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  getModuleRequirements,
  editSkillsData,
} from "../../../Apis/User_Apis/Course_Apis";
import { useQuery } from "@tanstack/react-query";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import { useMutation } from "@tanstack/react-query";

const ApplicationPage1 = ({ userId }) => {
  const { t } = useTranslation();
  const [skills, setSkills] = useState([]);
  console.log(userId);
  const application_id = "f7bf4dce-a39f-4284-a8e4-b36daa455085";

  const {
    data: moduleRequirementsResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["moduleRequirements", application_id],
    queryFn: () => getModuleRequirements(application_id),
    enabled: Boolean(application_id),
  });

  useEffect(() => {
    if (moduleRequirementsResponse?.data) {
      setSkills(moduleRequirementsResponse.data);

      console.log(moduleRequirementsResponse.data);
    }
  }, [moduleRequirementsResponse?.data]);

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

    // Rest of your default values
    defaultValues["language_skills"] = skills.language_skills || [
      { name: "", level: "", certificate: "" },
    ];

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

    defaultValues["internships"] = skills.internships || [
      {
        id: "",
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

    defaultValues["work_experience"] = skills.experiences || [
      {
        id: "",
        company_name: "",
        branch_id: "",
        activity: "",
        duration: "",
        city: "",
        country_id: "",
        description: "",
      },
    ];

    defaultValues["interests"] = skills.interests || "";
    defaultValues["german_proficiency"] = skills.german_proficiency || false;
    defaultValues["english_proficiency"] = skills.english_proficiency || false;

    return defaultValues;
  }, [skills]);

  // 1) Initialize the form
  const methods = useForm({
    defaultValues,
    // Optional: Validate on submit or on change, up to you
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const {
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = methods;

  useEffect(() => {
    if (skills) {
      reset(defaultValues);
    }
  }, [skills, reset, defaultValues]);

  const navigate = useNavigate();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const germanOrEnglishProficiency = skills?.german_or_english_proficiency;

  const validateGermanOrEnglishProficiency = (formData) => {
    if (!germanOrEnglishProficiency) return true; // If not required, skip

    const hasGerman = !!formData.german_proficiency;
    const hasEnglish = !!formData.english_proficiency;

    return hasGerman || hasEnglish;
  };

  useEffect(() => {
    if (germanOrEnglishProficiency) {
      methods.register("german_proficiency", {
        validate: (value) => {
          const englishSelected = methods.getValues("english_proficiency");
          return (
            value ||
            englishSelected ||
            "Please select either German or English proficiency."
          );
        },
      });

      methods.register("english_proficiency", {
        validate: (value) => {
          const germanSelected = methods.getValues("german_proficiency");
          return (
            value ||
            germanSelected ||
            "Please select either German or English proficiency."
          );
        },
      });
    }
  }, [germanOrEnglishProficiency, methods]);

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

    toast.error("Please complete all required fields to proceed.", {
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
  };

  const transformFormDataForBackend = (formData) => {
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
      last_edited: new Date().toISOString(),
      editor_id: skills.editor_id || "",
      german_proficiency: formData.german_proficiency || "",
      english_proficiency: formData.english_proficiency || "",
      interests: formData.interests || "",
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
          transformedData.completed_modules.push({
            id: module.id || "",
            module_name: module.module_name,
            last_edited: new Date().toISOString(),
            creator_id: "ff02d474-5a02-4197-8cee-be0eadab04b3",
            credits: module.credits,
            university__name: module.university__name,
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

  // Summaries
  const calculateCreditSummaries = () => {
    if (!skills || !skills.requirements) return [];

    return skills.requirements.map((requirement, index) => {
      const totalCredits = (requirement.completed_modules || []).reduce(
        (sum, module) => sum + (module.credits || 0),
        0
      );
      return (
        <p style={{ fontSize: "20px" }} key={`${skills.id}-${index}`}>
          In the section {index + 1} <strong>"{requirement.name_de}"</strong>,
          you have so far entered <strong>{totalCredits} credits</strong> out of
          the minimum required <strong>{requirement.credits} credits</strong>.
        </p>
      );
    });
  };
  const creditSummaries = calculateCreditSummaries();

  const bodyText = [
    <p>Your entered modules are shown below:</p>,
    ...creditSummaries,
    <p>
      After saving, you will be redirected to the last page of the application
      form.
    </p>,
  ];

  const saveMutation = useMutation({
    mutationFn: editSkillsData,
    onSuccess: () => {
      toast.success("Data saved successfully !", {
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
      toast.error("Failed to submit application: " + error.message, {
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

  // onSubmit
  const onSubmit = async (formData) => {
    if (!validateGermanOrEnglishProficiency(formData)) {
      toast.error(t("Please select either German or English proficiency."), {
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
      return;
    }

    console.log("Form Data:", formData);
    try {
      const transformedData = transformFormDataForBackend(formData);
      console.log("Transformed Data for Backend:", transformedData);
      await saveMutation.mutateAsync(transformedData);
    } catch (error) {
      console.error("Submit error:", error);
      toast.error("Failed to submit application. Please try again.", {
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
    }
  };

  // onError
  const onError = (errors) => {
    scrollToError(errors);
  };

  // Popup continue
  const handlePopupContinue = () => {
    setIsDialogOpen(false);
    navigate("/user/course/App_page2");
  };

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
      <NavBarUserPages
        editProfile="/user/edit-profile"
        AddressCard=""
        MortarBoard="#8AB8CF"
        University="#C8C8C8"
        Folder="#C8C8C8"
      />
      <HeaderPage headerText="ONLINE APPLICATION FORM FOR THE MASTER'S PROGRAM IN FINANCE, ACCOUNTING, AND TAXES" />

      {/* Provide form methods via context */}
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <div className="module-container">
            <div className="component-container">
              <b style={{ marginTop: "20px", fontSize: "25px" }}>
                Knowledge for the Master's degree in Finance, Accounting, and
                Taxes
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
                  <AddModules name={`requirement_${reqIndex}_modules`} />
                </React.Fragment>
              ))}

              {/* Additional sections for German, English proficiency, etc. */}
              {skills?.german_proficiency && (
                <AddGermanProficiency
                  name="german_proficiency"
                  errors={errors}
                />
              )}
              {skills?.english_proficiency && (
                <AddEnglishProficiency
                  name="english_proficiency"
                  errors={errors}
                />
              )}

              {germanOrEnglishProficiency &&
                errors.german_or_english_proficiency && (
                  <p
                    style={{ color: "#a94442" }}
                    role="alert"
                    id="german-english-error"
                  >
                    {t("Please select either German or English proficiency.")}
                  </p>
                )}

              {skills?.internships && <AddInternships name="internships" />}
              {skills?.work_experience && (
                <AddWorkExperiences name1="training" name2="work_experience" />
              )}
              {skills?.studies_abroad && (
                <AddStuddyAbroad name="studies_abroad" />
              )}
              {skills?.volunteering_and_leisure && (
                <AddExternalActivities name="volunteering_and_leisure" />
              )}

              <div className="center-button">
                <button
                  style={{ width: "210px", fontSize: "20px" }}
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

      {/* Save Data Popup */}
      <SaveDataPopup
        headerText="Your data has been saved."
        bodyText={bodyText}
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
        navPath="/applicationPage2"
        handleConfirm={handlePopupContinue}
        confirmButtonText="Continue"
        cancelButtonText="Cancel"
        buttonColor="#5bc0de"
      />

      <ToastContainer />
    </div>
  );
};

export default ApplicationPage1;
