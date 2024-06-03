import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CRFModule1 from "./CRFModule1";
import CRFModule2 from "./CRFModule2";
import CRFModule3 from "./CRFModule3";
import CRFModule5 from "./CRFModule5";
import CRFModule6 from "./CRFModule6";
import CRFModule7 from "./CRFModule7";
import { useCommonFormContext } from "../../../../contexts/CommonFormContext";
import SaveDataPopup from "../CommonComponents/SaveDataPopup";
import "./Module.css";

const CourseRegistrationForm = () => {
  const methods = useForm({
    defaultValues: {
      successfulModules30Credits: "",
      creditsInTest2: "",
      creditsInTest3: "",
      successfulModules20Credits: "",
      selectedLanguage: "",
      modules1: [{ moduleTitle: "", nameOfTheUniversity: "", credits: "" }],
      modules2: [{ moduleTitle: "", nameOfTheUniversity: "", credits: "" }],
    },
  });
  const {
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = methods;
  const {
    isDialogOpen,
    setIsDialogOpen,
    setTotalCreditsModules1,
    setTotalCreditsModules2,
    totalCreditsModules1,
    totalCreditsModules2,
  } = useCommonFormContext();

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

  const handleContinue = (data) => {
    const {
      successfulModules30Credits,
      creditsInTest2,
      creditsInTest3,
      successfulModules20Credits,
      selectedLanguage,
    } = data;

    let hasError = false;

    if (successfulModules30Credits !== "yes") {
      setError("successfulModules30Credits", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("successfulModules30Credits");
    }

    if (creditsInTest2 !== "yes") {
      setError("creditsInTest2", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("creditsInTest2");
    }

    if (creditsInTest3 !== "yes") {
      setError("creditsInTest3", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("creditsInTest3");
    }

    if (successfulModules20Credits !== "yes") {
      setError("successfulModules20Credits", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("successfulModules20Credits");
    }

    if (!selectedLanguage) {
      setError("selectedLanguage", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("selectedLanguage");
    }

    if (hasError) {
      showError("All required fields must be selected or filled.");
      return;
    }

    const totalCreditsModules1 = data.modules1.reduce(
      (total, current) => total + (parseInt(current.credits) || 0),
      0
    );
    const totalCreditsModules2 = data.modules2.reduce(
      (total, current) => total + (parseInt(current.credits) || 0),
      0
    );

    setTotalCreditsModules1(totalCreditsModules1);
    setTotalCreditsModules2(totalCreditsModules2);
    setIsDialogOpen(true);
  };

  return (
    <FormProvider {...methods}>
      <div>
        <div
          style={{
            marginTop: "3px",
            marginBottom: "5px",
            height: "50px",
            backgroundColor: "#8AB8CF",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          <h3 className="header-texts">
            ONLINE APPLICATION FORM FOR THE MASTER'S PROGRAM IN FINANZEN,
            RECHNUNGSWESEN UND STEUERN
          </h3>
        </div>
        <div className="module-container">
          <div className="component-container">
            <p style={{ fontSize: "22px" }}>
              Knowledge for the master’s program in Finanzen, Rechnungswesen und
              Steuern
            </p>
            <div className="line"></div>

            <CRFModule1 errors={errors} />
            <CRFModule2 name="modules1" />
            <CRFModule3 errors={errors} />
            <CRFModule2 name="modules2" />
            <CRFModule5 errors={errors} />
            <CRFModule6 />
            <CRFModule7 />

            <button
              onClick={handleSubmit(handleContinue)}
              className="continue-btn"
              type="button"
            >
              Continue
            </button>

            <SaveDataPopup
              a={`Data from ${totalCreditsModules1}`}
              headerText="Your data will now be temporarily stored until the application has been sent."
              bodyText={[
                "The module services you entered are shown below:",
                `In the first section of mathematics, statistics or econometrics you have so far entered ${totalCreditsModules1} credits of the minimum 12 credits required.`,
                `In the second section of business administration and economics, you have so far entered ${totalCreditsModules2} credits of the minimum required 60 credits.`,
                "After saving you will be redirected to the last page of the application form.",
              ]}
              isDialogOpen={isDialogOpen}
              setIsDialogOpen={setIsDialogOpen}
            />
            <ToastContainer />
          </div>
        </div>
      </div>
    </FormProvider>
  );
};

export default CourseRegistrationForm;
