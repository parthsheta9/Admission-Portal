// FinTaxAcc.jsx
import React, { useEffect, useState } from "react";
import FTAModule1 from "./FTAModule1";
import CRFModule2 from "../CourseRegistrationForm/CRFModule2";
import FTAModule2 from "./FTAModule2";
import FTAModule3 from "./FTAModule3";
import BasicSaveDataPopup from "../CourseRegistrationForm/SaveDataPopUp";
import { FormProvider, useForm } from "react-hook-form";
import { useCommonFormContext } from "../../../../contexts/CommonFormContext";

const FinTaxAcc = () => {
  const { isDialogOpen, setIsDialogOpen } = useCommonFormContext();
  const methods = useForm({
    defaultValues: {
      modules: [
        {
          moduleTitle: "",
          nameOfTheUniversity: "",
          credits: "",
        },
      ],
    },
  });
  const { getValues } = methods;

  const calculateSumOfCredits = (modules) => {
    const TotalCredits = modules?.reduce(
      (acc, current) => acc + Number(current?.credits || 0),
      0
    );
    console.log("Total Credits:", TotalCredits);
  };

  const handleSave = (e) => {
    setIsDialogOpen(true);
    const data = getValues();
    calculateSumOfCredits(data.modules);
  };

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
            <FTAModule1 />
            <CRFModule2 />
            <FTAModule2 />
            <CRFModule2 />
            <FTAModule3 />
            <CRFModule2 />
            <button onClick={handleSave} className="continue-btn" type="button">
              Continue
            </button>
          </FormProvider>

          <BasicSaveDataPopup
            isDialogOpen={isDialogOpen}
            setIsDialogOpen={setIsDialogOpen}
          />
        </div>
      </div>
    </div>
  );
};

export default FinTaxAcc;
