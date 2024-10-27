import React, { useState } from "react";
import MESModule1 from "./MESModule1";
import AddModules from "../CommonComponents/AddModules";
import MESModule2 from "./MESModule2";
import CRFModule5 from "../CourseRegistrationForm/CRFModule5";
import CRFModule6 from "../CommonComponents/AddLanguage";
import AddStuddyAbroad from "../CommonComponents/AddStuddyAbroad";
import AddInternships from "../CommonComponents/AddInternships";
import MESModule5 from "./MESModule5";
import AddWorkExperiences from "../CommonComponents/AddWorkExperiences";
import CRFModule7 from "../CommonComponents/AddExternalActivities";
import { FormProvider, useForm } from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NavBarUserPages from "../../NavBarUserPages/NavBarUserPages";
import { useCommonFormContext } from "../../../../contexts/CommonFormContext";
import SaveDataPopup from "../CommonComponents/SaveDataPopup";
import HeaderPage from "../CommonComponents/HeaderPage";

const MathEcoStat = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const {
    totalCreditsModules1MathEcoStat,
    totalCreditsModules2MathEcoStat,
    setTotalCreditsModules1MathEcoStat,
    setTotalCreditsModules2MathEcoStat,
  } = useCommonFormContext();

  const methods = useForm({
    defaultValues: {
      MathEcoStatModules1: [
        { moduleTitle: "", nameOfTheUniversity: "", credits: "" },
      ],
      MathEcoStatModules2: [
        { moduleTitle: "", nameOfTheUniversity: "", credits: "" },
      ],
      Internship: [
        {
          company: "",
          industry: "",
          activity: "",
          city: "",
          country: "",
          duration: "",
          description: "",
        },
      ],
      Work_Experience: [
        {
          company: "",
          branch: "",
          activity: "",
          duration: "",
          description: "",
        },
      ],
      Study_Abroad: [
        {
          duration: "",
          uniName: "",
          faculty: "",
          city: "",
          country: "",
          studyType: "",
        },
      ],
    },
  });

  const {
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors: formErrors },
  } = methods;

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

  const handleSave = (data) => {
    let hasError = false;
    const newErrors = {};

    // Ensure all required fields are validated
    const requiredFields = {
      successfulModules12Credits: "This field is required",
      successfulModules60Credits: "This field is required",
      successfulModules30Credits: "This field is required",
      successfulModules18Credits: "This field is required",
      selectedLanguage: "This field is required",
    };

    // Loop through required fields to check for errors
    Object.keys(requiredFields).forEach((field) => {
      if (!data[field]) {
        setError(field, {
          type: "manual",
          message: requiredFields[field],
        });
        newErrors[field] = requiredFields[field];
        hasError = true;
      } else {
        clearErrors(field);
      }
    });

    if (hasError) {
      showError("All required fields must be selected or filled");
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const totalCreditsModules1MathEcoStat = data.MathEcoStatModules1.reduce(
      (total, current) => total + (parseInt(current.credits) || 0),
      0
    );
    const totalCreditsModules2MathEcoStat = data.MathEcoStatModules2.reduce(
      (total, current) => total + (parseInt(current.credits) || 0),
      0
    );

    setTotalCreditsModules1MathEcoStat(totalCreditsModules1MathEcoStat);
    setTotalCreditsModules2MathEcoStat(totalCreditsModules2MathEcoStat);

    setIsDialogOpen(true);
  };

  return (
    <div>
      <NavBarUserPages
        coursePage="/MathEcoStat"
        navBarBackgroundColor="#C8C8C8"
      />
      <HeaderPage headerText="ONLINE APPLICATION FORM FOR THE MASTER'S PROGRAM IN Mathe, Statistik, Ökonometrie"></HeaderPage>

      <div className="module-container">
        <div className="component-container">
          <p style={{ fontSize: "22px" }}>
            Knowledge for the master’s program in TeststudiengangJuli2023
          </p>
          <div className="line"></div>
          <FormProvider {...methods}>
            {/**
           
        
           
          */}
            <MESModule1 errors={errors} />
            <AddModules name="MathEcoStatModules1" />
            <MESModule2 errors={errors} />
            <AddModules name="MathEcoStatModules2" />
            <CRFModule5 errors={errors} />
            <CRFModule6 errors={errors} />
            <AddStuddyAbroad isReadOnly={false} name="Study_Abroad" />
            <AddInternships isReadOnly={false} name="Internship" />
            <MESModule5 />
            <AddWorkExperiences isReadOnly={false} name="Work_Experience" />
            <CRFModule7 />

            <div className="center-button">
              <button
                className="continue-btn"
                type="submit"
                onClick={handleSubmit(handleSave)}
              >
                Continue
              </button>
            </div>
            <SaveDataPopup
              headerText="Your data will now be temporarily stored until the application
                has been sent."
              bodyText={[
                "The module services you entered are shown below:",
                `In the first section of mathematics, statistics or econometrics you have so far entered ${totalCreditsModules1MathEcoStat} credits of the minimum 12 credits required.`,
                `In the second section of business administration and economics, you have so far entered ${totalCreditsModules2MathEcoStat} credits of the minimum required 60 credits.`,

                "After saving you will be redirected to the last page of the application form.",
              ]}
              isDialogOpen={isDialogOpen}
              setIsDialogOpen={setIsDialogOpen}
              buttonColor="#3370B7"
              navPath={`/FinTaxAcc/further-information`}
            />
            <ToastContainer />
          </FormProvider>
        </div>
      </div>
    </div>
  );
};

export default MathEcoStat;
