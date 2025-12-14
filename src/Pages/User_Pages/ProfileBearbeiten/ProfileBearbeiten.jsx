import React, { useState, useEffect } from "react";
import PersonalData from "./PersonalData";
import DegreeData from "./DegreeData";
import CertificateData from "./CertificateData";
import { useForm, FormProvider, useFieldArray } from "react-hook-form";
import "react-toastify/dist/ReactToastify.css";
import "./ProfileBearbeiten.css";
import { useTranslation } from "react-i18next";
import HeaderPage from "../Courses/CommonComponents/HeaderPage";
import UniData from "./UniData";
import StudyData from "./StudyData";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import {
  getApplicantPersonalData,
  updateApplicantPersonalData,
} from "../../../Apis/User_Apis/ApplicantData_APIs";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToastError } from "../../../contexts/ToastErrorContext";
import InputDisabler from "../Courses/CommonComponents/InputDisabler";
import { useNavigate } from "react-router-dom";
import "./ProfileBearbeiten.css";

const ProfileBearbeiten = ({ userId }) => {
  const { t, i18n } = useTranslation();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { showToastError, showToastSuccess } = useToastError();
  const applicant_id = userId;
  const [isLocked, setIsLocked] = useState(false);
  const {
    data: applicantPersonalDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["applicantPersonalData", applicant_id],
    queryFn: () => getApplicantPersonalData(applicant_id),
    enabled: Boolean(applicant_id),
  });

  const mutation = useMutation({
    mutationFn: updateApplicantPersonalData,
    onSuccess: (data) => {
      console.log("Successfully updated requirement:", data);
      queryClient.invalidateQueries(["applicantPersonalData", applicant_id]); // Refresh related data
    },
    onError: (error) => {
      showToastError("Error updating requirement:", error);
    },
  });

  const methods = useForm({
    mode: "onSubmit",
    reValidateMode: "onSubmit",
    defaultValues: {
      gender: "",
      country_of_birth_id: "",
      nationality_id: "",
      address_country_id: "",
      university_country_id: "",
      degree_type: "",
      qualification_country_id: "",
      qualification_type: "",
      study_degrees: [
        {
          university_id: "",
          university_city: "",
          university_country_id: "",
          university_type: "",
          university_type_other: "",
          matriculation_number: null,
          type: "",
          type_other: "",
          maximum_credits: null,
          name: "",
          finished_thesis: "No",
          finished_certificate: "No",
          further_degrees_yes: "",
          credits: null,
          credits_non_ects: null,
          credits_other_university: "",
          grade_german: "",
          grade_numerical: "",
          grade_numerical_best: "",
          grade_numerical_min: "",
          grade_other: "",
          grade_other_best: "",
          grade_other_min: "",
        },
      ],
    },
  });

  const {
    setValue,
    watch,
    handleSubmit,
    control,
    formState: { errors },
    trigger,
    setError,
    clearErrors,
  } = methods; // Use setValue from methods

  const { fields, append, remove } = useFieldArray({
    control,
    name: "study_degrees",
  });

  const validateGrades = () => {
    const studyDegrees = watch("study_degrees");

    for (let index = 0; index < studyDegrees.length; index++) {
      const gradeGermanVal = watch(`study_degrees.${index}.grade_german`);
      const gradeNumericalVal = watch(`study_degrees.${index}.grade_numerical`);
      const gradeNumericalBest = watch(
        `study_degrees.${index}.grade_numerical_best`
      );
      const gradeNumericalMin = watch(
        `study_degrees.${index}.grade_numerical_min`
      );
      const gradeOtherVal = watch(`study_degrees.${index}.grade_other`);
      const gradeOtherBest = watch(`study_degrees.${index}.grade_other_best`);
      const gradeOtherMin = watch(`study_degrees.${index}.grade_other_min`);

      const isGradeGerman = !!gradeGermanVal;
      const isGradeNumerical = !!gradeNumericalVal;
      const isGradeOther = !!gradeOtherVal;

      // 1️⃣ At least one grading system
      if (!isGradeGerman && !isGradeNumerical && !isGradeOther) {
        showToastError(`${t("GRADE_SELECTED")} ${index + 1}.`);
        return false;
      }

      // 2️⃣ Only one grading system
      const gradingSelectedCount = [
        isGradeGerman,
        isGradeNumerical,
        isGradeOther,
      ].filter(Boolean).length;
      if (gradingSelectedCount > 1) {
        showToastError(`${t("GRADE_ONLY_ONE")} ${index + 1}.`);
        return false;
      }

      // 3️⃣ Numerical grade completeness
      if (isGradeNumerical) {
        if (!gradeNumericalBest || !gradeNumericalMin) {
          showToastError(`${t("GRADE_INCOMPLETE")} ${index + 1}.`);
          return false;
        }
        if (
          isNaN(gradeNumericalVal) ||
          isNaN(gradeNumericalBest) ||
          isNaN(gradeNumericalMin)
        ) {
          showToastError(`${t("GRADE_NUMERIC_INVALID")} ${index + 1}.`);
          return false;
        }
        if (+gradeNumericalBest <= +gradeNumericalMin) {
          showToastError(`${t("GRADE_NUMERIC_WRONG")} ${index + 1}.`);
          return false;
        }
      }

      // 4️⃣ German grade completeness
      if (isGradeGerman) {
        if (!gradeGermanVal) {
          showToastError(`${t("GRADE_INCOMPLETE")} ${index + 1}.`);
          return false;
        }
      }

      // 5️⃣ Other grade completeness
      if (isGradeOther) {
        if (!gradeOtherBest || !gradeOtherMin) {
          showToastError(`${t("GRADE_INCOMPLETE")} ${index + 1}.`);
          return false;
        }
      }
    }

    return true;
  };

  useEffect(() => {
    if (fields.length === 0) {
      append({});
    }
  }, [fields, append]);

  useEffect(() => {
    const PersonalData = applicantPersonalDataResponse?.data;
    const studyDegrees =
      applicantPersonalDataResponse?.data?.study_degrees || [];
    const genderAPIValue = PersonalData?.gender; // Direct value from API, e.g., "U"
    const genderUIValue = genderAPIValue || ""; // Default to empty string if undefined

    setValue("gender", genderUIValue);

    if (applicantPersonalDataResponse?.data) {
      console.log(PersonalData);
      if (PersonalData.open_applications === true) {
        setIsLocked(true);
      } else {
        setIsLocked(false);
      }
      sessionStorage.setItem("firstname", PersonalData.firstname);
      sessionStorage.setItem("lastname", PersonalData.lastname);
      setValue("firstname", PersonalData.firstname || "");
      setValue("lastname", PersonalData.lastname || "");
      setValue("gender", genderUIValue);
      setValue("birthdate", PersonalData.birthdate || "");
      setValue("address", PersonalData.address || "");
      setValue("city_of_birth", PersonalData.city_of_birth || "");
      setValue("addition_to_address", PersonalData.addition_to_address || "");
      setValue("postal_code", PersonalData.postal_code || "");
      setValue("city", PersonalData.city || "");
      setValue("telephone", PersonalData.telephone || "");
      setValue("qualification_type", PersonalData.qualification_type || "");
      setValue("qualification_date", PersonalData.qualification_date || "");
      setValue("qualification_city", PersonalData.qualification_city || "");
      setValue(
        "qualification_country_id",
        PersonalData.qualification_country_id || ""
      );
      console.log("studyDegrees", studyDegrees);
      setValue(
        "study_degrees",
        studyDegrees.length > 0
          ? studyDegrees.map((degree) => ({
              university_id: degree.university_id || "",
              university_city: degree.university_city || "",
              university_country_id: degree.university_country_id || "",
              university_type: degree.university_type || "",
              university_type_other: degree.university_type_other || "",
              matriculation_number: degree.matriculation_number || null,
              type: degree.type || "",
              type_other: degree.type_other || "",
              maximum_credits: degree.maximum_credits || null,
              //        university_other: degree.university_other || "",
              name: degree.name || "",
              finished_thesis: degree.finished_thesis ? "Yes" : "No",
              finished_certificate: degree.finished_certificate ? "Yes" : "No",
              further_degrees_yes: degree.further_degrees_yes || "",
              finished_degree: degree.finished_degree ? "Yes" : "No",
              credits: degree.credits ? String(degree.credits) : "",
              credits_non_ects: degree.credits_non_ects
                ? String(degree.credits_non_ects)
                : "",
              credits_other_university: degree.credits_other_university
                ? "Yes"
                : "No",
              grade_german: degree.grade_german || "",
              grade_numerical: degree.grade_numerical || "",
              grade_numerical_best: degree.grade_numerical_best || "",
              grade_numerical_min: degree.grade_numerical_min || "",
              grade_other: degree.grade_other || "",
              grade_other_best: degree.grade_other_best || "",
              grade_other_min: degree.grade_other_min || "",
            }))
          : [{}] // Initialize with an empty object if no degrees exist
      );
    }
  }, [applicantPersonalDataResponse?.data, setValue]);

  const showError = (message) => {
    showToastError(message);
  };

  const scrollToError = (errors) => {
    const firstErrorField = Object.keys(errors)[0];
    if (firstErrorField) {
      const fieldName = firstErrorField.includes(".")
        ? firstErrorField.split(".")[0]
        : firstErrorField;
      const el = document.querySelector(`[name="${firstErrorField}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    const errorKeys = Object.keys(errors);

    if (errorKeys.length > 0 && !errors[errorKeys[0]]?.message) {
      showToastError(t("REQUIRED_FIELDS"));
    }
  };

  const showValidationErrors = () => {
    Object.entries(errors).forEach(([key, value]) => {
      showError(`${key}: ${value.message}`); // Show each validation error in toaster
    });
  };

  const onSubmit = (data) => {
    const studyDegrees = data.study_degrees;
    let isValid = true;

    if (!isValid) {
      return;
    }

    // Check if any other form validation errors exist
    if (Object.keys(errors).length > 0) {
      showValidationErrors();
      return; // Stop submission if there are errors
    }

    if (!validateGrades()) {
      return; // Prevent form submission if validation fails
    }

    if (Object.keys(errors).length > 0) {
      showValidationErrors();
      return; // Stop submission if there are errors
    }

    console.log(data, "ProfileBerbeiten_Data");

    const payload = {
      applicant_id,
      matriculation_number: data?.matriculation_number,
      firstname: data.firstname,
      lastname: data.lastname,
      gender: data.gender,
      original: true,
      birthdate: data.birthdate,
      country_of_birth_id: data.country_of_birth_id,
      city_of_birth: data.city_of_birth,
      nationality_id: data.nationality_id,
      address: data.address,
      addition_to_address: data.addition_to_address,
      address_country_id: data.address_country_id,
      postal_code: data.postal_code,
      city: data.city,
      telephone: data.telephone,
      qualification_country_id: data.qualification_country_id,
      qualification_type: data.qualification_type,
      qualification_date: data.qualification_date,
      qualification_city: data.qualification_city,
      study_degrees: data.study_degrees.map((degree) => ({
        university_id: degree.university_id || "",
        university_city: degree.university_city || "",
        university_country_id: degree.university_country_id || "",
        university_type: degree.university_type || "",
        university_type_other: degree.university_type_other || "",
        type: degree.type || "",
        type_other: degree.type_other || "",
        name: degree.name || "",
        maximum_credits: degree.maximum_credits
          ? parseInt(degree.maximum_credits, 10)
          : null,
        finished_degree: degree.finished_degree === "Yes",
        finished_thesis: degree.finished_thesis === "Yes",
        finished_certificate: degree.finished_certificate === "Yes",
        matriculation_number: degree.matriculation_number
          ? parseInt(degree.matriculation_number, 10)
          : null,
        credits: degree.credits ? parseInt(degree.credits, 10) : null,
        credits_non_ects: degree.credits_non_ects
          ? parseInt(degree.credits_non_ects, 10)
          : null,
        credits_other_university:
          degree.credits_other_university === "Yes"
            ? true
            : degree.credits_other_university === "No"
            ? false
            : null,

        grade_german: degree.grade_german
          ? degree.grade_german.replace(".", ",")
          : null, // Keep German format
        grade_numerical: degree.grade_numerical
          ? degree.grade_numerical.replace(".", ",")
          : null,
        grade_numerical_best: degree.grade_numerical_best
          ? degree.grade_numerical_best.replace(".", ",")
          : null,
        grade_numerical_min: degree.grade_numerical_min
          ? degree.grade_numerical_min.replace(".", ",")
          : null,
        grade_other: degree.grade_other || "",
        grade_other_best: degree.grade_other_best || "",
        grade_other_min: degree.grade_other_min || "",
      })),
    };

    console.log(payload, "Profile Data sent");
    mutation.mutate(payload, {
      onSuccess: (response) => {
        console.log("API Response:", response); // Debug response
        showToastSuccess(t("PROFILE_UPDATED"));
        queryClient.invalidateQueries(["applicantPersonalData", applicant_id]);
        setTimeout(() => navigate("/"), 1500);
      },
      onError: (error) => {
        console.error("API Error:", error?.response?.data || error.message);
        showToastError("API Error:", error?.response?.data || error.message);
        const errorMessages = error?.response?.data?.errors || [
            error?.response?.data?.message,
          ] || [error.message];
        errorMessages.forEach((err) => {
          showToastError(` ${err}`);
        });
      },
    });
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
    <div
      className="profilebearbeiten-container"
      style={{ width: "100%", boxSizing: "border-box", overflow: "hidden" }}
    >
      <HeaderPage
        headerText={t("MASTERPORTAL_HEADER")}
        homeButton={true}
        hideLogout={false}
      ></HeaderPage>

      <FormProvider {...methods}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <form onSubmit={methods.handleSubmit(onSubmit, scrollToError)}>
            <PersonalData
              isReadOnly={false}
              sec_heading={t("PERSONAL_DATA")}
              isLocked={isLocked}
              nationality_id={
                applicantPersonalDataResponse?.data?.nationality_id
              }
              address_country_id={
                applicantPersonalDataResponse?.data?.address_country_id
              }
              country_of_birth_id={
                applicantPersonalDataResponse?.data?.country_of_birth_id
              }
              selectiveHeading={true}
            />

            <CertificateData
              qualification_country_id={
                applicantPersonalDataResponse?.data?.qualification_country_id
              }
            />

            {fields.map((field, index) => (
              <div key={field.id}>
                <UniData
                  isReadOnly={false}
                  index={index}
                  sec_heading={t("DEGREE_SEC_HEADING")}
                  university_country_id={watch(
                    `study_degrees.${index}.university_country_id`
                  )}
                  university_id={watch(`study_degrees.${index}.university_id`)}
                />
                <StudyData index={index} />
                <DegreeData index={index} />
                <div
                  style={{ height: "5px", margin: "40px 0px 40px 0px" }}
                  className="subtle-line"
                ></div>

                <div className="addStudyDegree-btn-container">
                  {index !== 0 && (
                    <div
                      className="mobile-add-studyDegree "
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        marginTop: "30px",
                        marginBottom: "30px",
                      }}
                    >
                      <button
                        type="button"
                        className="dynamic-input-btn delete-btn"
                        style={{
                          margin: "30px 65px 0px 40px",
                          height: "50px",
                          width: "420px",
                          fontSize: "22px",
                          height: "100%",
                          padding: "20px",
                        }}
                        onClick={() => remove(index)}
                      >
                        {t("DELETE_STUDY_DEGREE")}
                      </button>
                    </div>
                  )}

                  <div
                    className="mobile-add-studyDegree"
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      marginTop: "30px",
                      marginBottom: "30px",
                    }}
                  >
                    <button
                      type="button"
                      className="add-center-btn dynamic-input-btn add-Study-btn"
                      style={{
                        margin: "30px 65px 0px 40px",
                        height: "50px",
                        width: "420px",
                        fontSize: "22px",
                        height: "100%",
                        padding: "20px",
                      }}
                      onClick={() =>
                        append({
                          university_id: "",
                          university_city: "",
                          university_country_id: "",
                          university_type: "",
                          university_type_other: "",
                          degree_type: "",
                          degree_type_other: "",
                          university_other: "",
                          study_program_name: "",
                          finished_degree: "",
                          finished_thesis: "",
                          finished_certificate: "",
                          further_degrees_yes: "",
                          credits: "",
                          credits_non_ects: "",
                          credits_other_university: "",
                          grade_german: "",
                          grade_numerical: "",
                          grade_numerical_best: "",
                          grade_numerical_min: "",
                          type: "",
                          type_other: ""
                        })
                      }
                    >
                      {t("ADD_STUDY_DEGREE")}
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div className="center-button">
              <button
                type="submit"
                className="continue-btn"
                style={{ width: "150px" }}
              >
                {t("SAVE")}
              </button>
            </div>
          </form>
        </div>
      </FormProvider>
      <InputDisabler isDisabled={isLocked} />
    </div>
  );
};

export default ProfileBearbeiten;
