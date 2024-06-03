import React, { createContext, useState, useContext } from "react";

const CommonFormContext = createContext();

export function CommonFormContextProvider({ children }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [totalCreditsModules1, setTotalCreditsModules1] = useState(0);
  const [totalCreditsModules2, setTotalCreditsModules2] = useState(0);
  const [totalCreditsModules1FinTaxAcc, setTotalCreditsModules1FinTaxAcc] =
    useState(0);
  const [totalCreditsModules2FinTaxAcc, setTotalCreditsModules2FinTaxAcc] =
    useState(0);
  const [totalCreditsModules3FinTaxAcc, setTotalCreditsModules3FinTaxAcc] =
    useState(0);

  const headerText =
    "Your data will now be temporarily stored until the application has been sent.";
  const bodyText = [
    "The module services you entered are shown below:",
    `In the first section of mathematics, statistics or econometrics you have so far entered ${totalCreditsModules1} credits of the minimum 12 credits required.`,
    `In the second section of business administration and economics, you have so far entered ${totalCreditsModules2} credits of the minimum required 60 credits.`,
    "After saving you will be redirected to the last page of the application form.",
  ];

  return (
    <CommonFormContext.Provider
      value={{
        isDialogOpen,
        setIsDialogOpen,
        totalCreditsModules1,
        setTotalCreditsModules1,
        totalCreditsModules2,
        setTotalCreditsModules2,
        totalCreditsModules1FinTaxAcc,
        setTotalCreditsModules1FinTaxAcc,
        totalCreditsModules2FinTaxAcc,
        setTotalCreditsModules2FinTaxAcc,
        totalCreditsModules3FinTaxAcc,
        setTotalCreditsModules3FinTaxAcc,
        headerText,
        bodyText,
      }}
    >
      {children}
    </CommonFormContext.Provider>
  );
}
export function useCommonFormContext() {
  const context = useContext(CommonFormContext);
  if (!context) {
    throw new Error("Outside");
  }
  return context;
}
