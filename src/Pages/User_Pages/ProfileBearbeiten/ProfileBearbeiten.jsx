import React, { useState, useEffect } from "react";
import PersonalData from "./PersonalData";
import DegreeData from "./DegreeData";
import CertificateData from "./CertificateData";
import { useForm, FormProvider } from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";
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

const ProfileBearbeiten = ({ userId }) => {
  console.log(userId, "userID");
  const { t, i18n } = useTranslation();
  const queryClient = useQueryClient();
  const applicant_id = "ff02d474-5a02-4197-8cee-be0eadab04b3";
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
      console.error("Error updating requirement:", error);
    },
  });

  const methods = useForm({
    defaultValues: {
      gradeGerman: true,
      gradeNumerical: false,
      gradeOther: false,
      further_degrees: null,
      grade_german: null,
      grade_numerical: null,
      grade_numerical_best: null,
      grade_numerical_min: null,
      grade_other: null,
      grade_other_best: null,
      grade_other_min: null,
      credits: null,
      gender: "",
      country_of_birth_id: "",
      nationality_id: "",
      university_country_id: "",
      degree_type: "",
    },
  });

  const {
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = methods; // Use setValue from methods

  //Handing Gender Data
  const genderMapping = {
    M: "Male",
    W: "Female",
    U: "Other",
    Male: "M",
    Female: "W",
    Other: "U",
  };

  const FutureYear = watch(["qualification_date"]);

  const grades = watch([
    "grade_german",
    "grade_numerical",
    "grade_numerical_best",
    "grade_numerical_min",
    "grade_other",
    "grade_other_best",
    "grade_other_min",
  ]);
  const validateGrades = () => {
    const [
      grade_german,
      grade_numerical,
      grade_numerical_best,
      grade_numerical_min,
      grade_other,
      grade_other_best,
      grade_other_min,
    ] = grades;

    const [qualification_date] = FutureYear;

    // Validation rules
    const rules = [
      // Ensure at least one grading detail is provided
      {
        condition: !grade_german && !grade_numerical && !grade_other,
        message: "Please provide at least one grading detail.",
      },
      // Ensure only one grading system is used
      {
        condition:
          grade_german &&
          (grade_numerical ||
            grade_other ||
            grade_numerical_best ||
            grade_numerical_min),
        message: "Please choose only one grading system.",
      },
      {
        condition:
          grade_numerical &&
          (grade_german || grade_other || grade_other_best || grade_other_min),
        message: "Please choose only one grading system.",
      },
      {
        condition:
          grade_other &&
          (grade_german ||
            grade_numerical ||
            grade_numerical_best ||
            grade_numerical_min),
        message: "Please choose only one grading system.",
      },
      // Ensure numerical grading completeness
      {
        condition:
          grade_numerical && (!grade_numerical_best || !grade_numerical_min),
        message:
          "Please provide both 'Highest Possible Grade' and 'Lowest Passing Grade' for numerical grading.",
      },
      // Ensure other grading completeness
      {
        condition: grade_other && (!grade_other_best || !grade_other_min),
        message:
          "Please provide both 'Highest Possible Grade' and 'Lowest Passing Grade' for other grading.",
      },
      {
        condition: qualification_date > new Date().getFullYear(),
        message: "Please provide correct year",
      },
    ];

    // Iterate over rules and show the first error
    for (const { condition, message } of rules) {
      if (condition) {
        showError(message);
        return false; // Stop further validation
      }
    }

    return true; // All validations passed
  };

  useEffect(() => {
    const PersonalData = applicantPersonalDataResponse?.data;
    const studyDegrees = applicantPersonalDataResponse?.data?.study_degrees;
    const genderAPIValue = PersonalData?.gender; // Direct value from API, e.g., "U"
    const genderUIValue = genderAPIValue || ""; // Default to empty string if undefined

    setValue("gender", genderUIValue);

    if (applicantPersonalDataResponse?.data) {
      setValue("firstname", PersonalData.firstname || "");
      setValue("lastname", PersonalData.lastname || "");
      setValue("gender", genderUIValue);
      setValue("birthdate", PersonalData.birthdate || "");
      setValue("city_of_birth", PersonalData.city_of_birth || "");
      setValue("address", PersonalData.address || "");
      setValue("addition_to_address", PersonalData.addition_to_address || "");
      setValue("postal_code", PersonalData.postal_code || "");
      setValue("city", PersonalData.city || "");
      setValue("telephone", PersonalData.telephone || "");
      setValue("qualification_type", PersonalData.qualification_type || "");
      setValue("qualification_date", PersonalData.qualification_date || "");
      setValue("qualification_city", PersonalData.qualification_city || "");
      setValue("study_program_name", studyDegrees[0].study_program_name || "");
      setValue("university_city", studyDegrees[0].university_city || "");
      setValue("grade_german", studyDegrees[0].grade_german || "");
      setValue("grade_numerical", studyDegrees[0].grade_numerical || "");
      setValue(
        "grade_numerical_best",
        studyDegrees[0].grade_numerical_best || ""
      );
      setValue(
        "grade_numerical_min",
        studyDegrees[0].grade_numerical_min || ""
      );
      setValue("grade_other", studyDegrees[0].grade_other || "");
      setValue("grade_other_best", studyDegrees[0].grade_other_best || "");
      setValue("grade_other_min", studyDegrees[0].grade_other_min || "");
      setValue(
        "finished_degree",
        studyDegrees[0].finished_degree ? "Yes" : "No"
      );
      setValue(
        "finished_thesis",
        studyDegrees[0].finished_thesis ? "Yes" : "No"
      );
      setValue(
        "further_degrees_yes",
        studyDegrees[0].further_degrees_yes || ""
      );
      setValue("degree_type", studyDegrees[0].degree_type || "");
    }
  }, [applicantPersonalDataResponse?.data, setValue]);

  const showError = (message) => {
    toast.error(message, {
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

  const showValidationErrors = () => {
    Object.entries(errors).forEach(([key, value]) => {
      showError(`${key}: ${value.message}`); // Show each validation error in toaster
    });
  };

  const onSubmit = (data) => {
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
      study_degrees: [
        {
          university_id: data.university_id,
          type: data.degree_type,
          type_other: data.degree_type_other,
          university_other: data.university_other,
          university_type: data.university_type,
          university_type_other: data.university_type_other,
          university_city: data.university_city,
          university_country_id: data.university_country_id,
          finished_thesis: data.finished_degree === "yes",
          finished_degree: data.finished_degree === "yes",
          finished_certificate: data.finished_certificate === "yes",
          further_degrees_yes: data.further_degrees_yes,
          name: data.study_program_name,
          credits: data.credits ? parseInt(data.credits, 10) : null,
          credits_other_university: data.credits_other_university,
          grade_german: data.grade_german
            ? parseInt(data.grade_german, 10)
            : null,
          grade_numerical: data.grade_numerical
            ? parseInt(data.grade_numerical, 10)
            : null,
          grade_numerical_best: data.grade_numerical_best
            ? parseInt(data.grade_numerical_best, 10)
            : null,
          grade_numerical_min: data.grade_numerical_min
            ? parseInt(data.grade_numerical_min, 10)
            : null,
          grade_other_best: data.grade_numerical_best,
          grade_other_min: data.grade_other_min,
          further_degrees: data.finished_degree === "yes",
          further_degrees_yes: data.further_degrees_yes,
        },
      ],
    };
    mutation.mutate(payload, {
      onSuccess: (response) => {
        console.log("API Response:", response); // Debug response
        toast.success("Profile updated successfully!", {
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
        queryClient.invalidateQueries(["applicantPersonalData", applicant_id]);
      },
      onError: (error) => {
        console.error("API Error:", error?.response?.data || error.message);
        const errorMessages = error?.response?.data?.errors || [
            error?.response?.data?.message,
          ] || [error.message];
        errorMessages.forEach((err) => {
          toast.error(` ${err}`, {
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
              borderRadius: "8px",
              padding: "12px",
            },
          });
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
    <div>
      <HeaderPage
        headerText=" PROCESSING OF THE APPLICANT PROFILE FOR MASTER'S PROGRAMS OF THE
          FACULTY OF ECONOMIC SCIENCES OF THE GEORG-AUGUST-UNIVERSITY OF
          GÖTTINGEN"
      ></HeaderPage>

      <FormProvider {...methods}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            <PersonalData
              isReadOnly={false}
              sec_heading={t("PERSONAL_DATA")}
              country_of_birth_id={
                applicantPersonalDataResponse?.data.country_of_birth_id
              }
              nationality_id={
                applicantPersonalDataResponse?.data.nationality_id
              }
              address_country_id={
                applicantPersonalDataResponse?.data.address_country_id
              }
            />
            <UniData
              isReadOnly={false}
              sec_heading={t("DEGREE_SEC_HEADING")}
              university_country_id={
                applicantPersonalDataResponse?.data?.study_degrees[0]
                  ?.university__country_id
              }
              university_id={
                applicantPersonalDataResponse?.data?.study_degrees[0]
                  ?.university_id
              }
            />
            <DegreeData />
            <StudyData />
            <CertificateData
              qualification_country_id={
                applicantPersonalDataResponse?.data?.qualification_country_id
              }
            />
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
          <ToastContainer />
        </div>
      </FormProvider>
    </div>
  );
};

export default ProfileBearbeiten;
