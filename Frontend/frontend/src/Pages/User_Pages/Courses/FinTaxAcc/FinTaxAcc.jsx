import React from "react";
import FTAModule1 from "./FTAModule1";
import CRFModule2 from "../CourseRegistrationForm/CRFModule2";
import FTAModule2 from "./FTAModule2";
import FTAModule3 from "./FTAModule3";
import SaveDataPopup from "../CommonComponents/SaveDataPopup";
import { FormProvider, useForm } from "react-hook-form";
import { useCommonFormContext } from "../../../../contexts/CommonFormContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const FinTaxAcc = () => {
  const {
    isDialogOpen,
    setIsDialogOpen,
    totalCreditsModules1FinTaxAcc,
    setTotalCreditsModules1FinTaxAcc,
    totalCreditsModules2FinTaxAcc,
    setTotalCreditsModules2FinTaxAcc,
    totalCreditsModules3FinTaxAcc,
    setTotalCreditsModules3FinTaxAcc,
  } = useCommonFormContext();

  const methods = useForm({
    defaultValues: {
      successfulModules30Credits: "",
      creditRequire60: "",
      creditRequire30: "",
      creditRequire18: "",
      successfulModules10Credits: "",
      FinTaxAccModules1: [
        { moduleTitle: "", nameOfTheUniversity: "", credits: "" },
      ],
      FinTaxAccModules2: [
        { moduleTitle: "", nameOfTheUniversity: "", credits: "" },
      ],
      FinTaxAccModules3: [
        { moduleTitle: "", nameOfTheUniversity: "", credits: "" },
      ],
    },
  });

  const {
    getValues,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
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
    const {
      successfulModules30Credits,
      creditRequire60,
      creditRequire30,
      creditRequire18,
      successfulModules10Credits,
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

    if (creditRequire60 !== "yes") {
      setError("creditRequire60", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("creditRequire60");
    }

    if (creditRequire30 !== "yes") {
      setError("creditRequire30", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("creditRequire30");
    }

    if (creditRequire18 !== "yes") {
      setError("creditRequire18", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("creditRequire18");
    }

    if (successfulModules10Credits !== "yes") {
      setError("successfulModules10Credits", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("successfulModules10Credits");
    }

    if (hasError) {
      showError("All required fields must be selected or filled");
      return;
    }

    const totalCreditsModules1FinTaxAcc = data.FinTaxAccModules1.reduce(
      (total, current) => total + (parseInt(current.credits) || 0),
      0
    );
    const totalCreditsModules2FinTaxAcc = data.FinTaxAccModules2.reduce(
      (total, current) => total + (parseInt(current.credits) || 0),
      0
    );
    const totalCreditsModules3FinTaxAcc = data.FinTaxAccModules3.reduce(
      (total, current) => total + (parseInt(current.credits) || 0),
      0
    );

    console.log("Total Credits Module 1:", totalCreditsModules1FinTaxAcc);
    console.log("Total Credits Module 2:", totalCreditsModules2FinTaxAcc);
    console.log("Total Credits Module 3:", totalCreditsModules3FinTaxAcc);

    setTotalCreditsModules1FinTaxAcc(totalCreditsModules1FinTaxAcc);
    setTotalCreditsModules2FinTaxAcc(totalCreditsModules2FinTaxAcc);
    setTotalCreditsModules3FinTaxAcc(totalCreditsModules3FinTaxAcc);

    setIsDialogOpen(true);
  };
  const a = 2;

  return (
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

          <FormProvider {...methods}>
            <FTAModule1 errors={errors} />
            <CRFModule2 name="FinTaxAccModules1" />
            <FTAModule2 errors={errors} />
            <CRFModule2 name="FinTaxAccModules2" />
            <FTAModule3 errors={errors} />
            <CRFModule2 name="FinTaxAccModules3" />

            <button
              onClick={handleSubmit(handleSave)}
              className="continue-btn"
              type="button"
            >
              Continue
            </button>
          </FormProvider>

          <SaveDataPopup
            bodyText={[
              "The module services you entered are shown below:",
              `In the first section of mathematics, statistics or econometrics you have so far entered ${totalCreditsModules1FinTaxAcc} credits of the minimum 12 credits required.`,
              `In the second section of business administration and economics, you have so far entered ${totalCreditsModules2FinTaxAcc} credits of the minimum required 60 credits.`,
              `In the third section of business administration and economics, you have so far entered ${totalCreditsModules3FinTaxAcc} credits of the minimum required 12 credits.`,
              "After saving you will be redirected to the last page of the application form.",
            ]}
            isDialogOpen={isDialogOpen}
            setIsDialogOpen={setIsDialogOpen}
          />
          <ToastContainer />
        </div>
      </div>
    </div>
  );
};

export default FinTaxAcc;
