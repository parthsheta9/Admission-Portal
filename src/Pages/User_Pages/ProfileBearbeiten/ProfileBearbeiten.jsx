import React from "react";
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

let render_count = 0;

const ProfileBearbeiten = () => {
  const { t } = useTranslation();
  render_count++;
  const methods = useForm({
    defaultValues: {
      gradingGerman: true, // Set default grading system to German
      gradingNumeric: false,
      gradingAlphaNumeric: false,
      finalGrade: "",
      finalGradeNumeric: "",
      highestPossibleGradeNumeric: "",
      lowestPossibleGradeNumeric: "",
      finalGradeAlphaNumeric: "",
      highestPossibleGradeAN: "",
      lowestPassingGradeAN: "", // Define this variable   BD362F
    },
  });

  const showError = (message) => {
    toast.error(message, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      className: "custom-toast",
      closeButton: <div className="custom-toast-close">✖</div>,
    });
  };

  const onSubmit = (data) => {
    const {
      gradingGerman,
      finalGrade,
      gradingNumeric,
      finalGradeNumeric,
      highestPossibleGradeNumeric,
      lowestPossibleGradeNumeric,
      gradingAlphaNumeric,
      finalGradeAlphaNumeric,
      highestPossibleGradeAN,
      lowestPassingGradeAN, // Include this variable in destructuring
    } = data;

    // Ensure only one grading system is selected and validated correctly
    if (gradingGerman) {
      if (
        !finalGrade ||
        gradingNumeric ||
        gradingAlphaNumeric ||
        finalGradeNumeric ||
        highestPossibleGradeNumeric ||
        lowestPossibleGradeNumeric ||
        finalGradeAlphaNumeric ||
        highestPossibleGradeAN ||
        lowestPassingGradeAN
      ) {
        showError("Please select atleast one grading system.");
        return;
      }
    } else if (gradingNumeric) {
      if (
        !finalGradeNumeric ||
        !highestPossibleGradeNumeric ||
        !lowestPossibleGradeNumeric ||
        gradingGerman ||
        gradingAlphaNumeric ||
        finalGrade ||
        finalGradeAlphaNumeric ||
        highestPossibleGradeAN ||
        lowestPassingGradeAN
      ) {
        showError(
          "Please fill all fields for the numeric grading system and ensure other fields are empty."
        );
        return;
      }
    } else if (gradingAlphaNumeric) {
      if (
        !finalGradeAlphaNumeric ||
        !highestPossibleGradeAN ||
        !lowestPassingGradeAN ||
        gradingGerman ||
        gradingNumeric ||
        finalGrade ||
        finalGradeNumeric ||
        highestPossibleGradeNumeric ||
        lowestPossibleGradeNumeric
      ) {
        showError(
          "Please fill all fields for the alpha-numeric grading system and ensure other fields are empty."
        );
        return;
      }
    } else {
      showError("Please select a grading system.");
      return;
    }

    // Clear error if validation passes
    console.log(data);
  };

  return (
    <div>
      <HeaderPage
        headerText=" PROCESSING OF THE APPLICANT PROFILE FOR MASTER'S PROGRAMS OF THE
          FACULTY OF ECONOMIC SCIENCES OF THE GEORG-AUGUST-UNIVERSITY OF
          GÖTTINGEN"
      ></HeaderPage>

      <h1>render_count:{render_count}</h1>
      <FormProvider {...methods}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            <PersonalData isReadOnly={false} sec_heading={t("PERSONAL_DATA")} />
            <UniData isReadOnly={false} sec_heading={t("DEGREE_SEC_HEADING")} />
            <DegreeData />
            <StudyData />
            <CertificateData />
            <div className="center-button">
              <button type="submit" className="continue-btn">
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
