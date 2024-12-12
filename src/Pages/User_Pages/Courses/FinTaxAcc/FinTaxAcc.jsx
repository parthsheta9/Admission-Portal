import React, { useState, useEffect } from "react";
import FTAModule1 from "./FTAModule1";
import AddModules from "../CommonComponents/AddModules";
import FTAModule2 from "./FTAModule2";
import FTAModule3 from "./FTAModule3";
import SaveDataPopup from "../CommonComponents/SaveDataPopup";
import { FormProvider, useForm } from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NavBarUserPages from "../../NavBarUserPages/NavBarUserPages";
import { useFinTaxAccData } from "../../../../contexts/FinTaxAccContext";
import { useTranslation } from "react-i18next";
import HeaderPage from "../CommonComponents/HeaderPage";

const FinTaxAcc = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { t } = useTranslation();

  const {
    formData,
    setFormData,
    totalCreditsModules1FinTaxAcc,
    setTotalCreditsModules1FinTaxAcc,
    totalCreditsModules2FinTaxAcc,
    setTotalCreditsModules2FinTaxAcc,
    totalCreditsModules3FinTaxAcc,
    setTotalCreditsModules3FinTaxAcc,
  } = useFinTaxAccData();

  const methods = useForm({
    defaultValues: {
      formData,
    },
  });
  useEffect(() => {
    methods.reset(formData);
  }, [formData, methods]);

  const {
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
    setFormData(data);

    console.log(data);
  };

  return (
    <div>
      <NavBarUserPages
        coursePage="/FinTaxAcc"
        navBarBackgroundColor="#C8C8C8"
      />
      <HeaderPage
        headerText="ONLINE APPLICATION FORM FOR THE MASTER'S PROGRAM IN FINANZEN,
          RECHNUNGSWESEN UND STEUERN"
      ></HeaderPage>

      <div className="module-container">
        <div className="component-container">
          <p style={{ fontSize: "22px" }}>{t("FINTAXACC_HEADING")}</p>
          <div className="line"></div>

          <FormProvider {...methods}>
            <FTAModule1 errors={errors} />
            <AddModules name="FinTaxAccModules1" />
            <FTAModule2 errors={errors} />
            <AddModules name="FinTaxAccModules2" />
            <FTAModule3 errors={errors} />
            <AddModules name="FinTaxAccModules3" />

            <div className="center-button">
              <button
                onClick={handleSubmit(handleSave)}
                className="continue-btn"
                type="button"
              >
                {t("CONTINUE")}
              </button>
            </div>

            <SaveDataPopup
              headerText="Your data will now be temporarily stored until the application
                has been sent."
              bodyText={[
                "The module services you entered are shown below:",
                t("FIRST_SEC_FTA", {
                  credits: totalCreditsModules1FinTaxAcc,
                  subject: "Finance, Accounting and Tax",
                }),
                t("SECOND_SEC_FTA", {
                  credits: totalCreditsModules2FinTaxAcc,
                  subject: "Finance, Accounting and Tax",
                }),
                t("THIRD_SEC_FTA", {
                  credits: totalCreditsModules3FinTaxAcc,
                  subject: "Finance, Accounting and Tax",
                }),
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

export default FinTaxAcc;
