import React, { createContext, useState, useContext } from "react";
import i18n from "i18next";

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
  const [totalCreditsModules1MathEcoStat, setTotalCreditsModules1MathEcoStat] =
    useState(0);
  const [totalCreditsModules2MathEcoStat, setTotalCreditsModules2MathEcoStat] =
    useState(0);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <CommonFormContext.Provider
      value={{
        isDialogOpen,
        totalCreditsModules2,
        totalCreditsModules1,
        totalCreditsModules1FinTaxAcc,
        totalCreditsModules2FinTaxAcc,
        totalCreditsModules3FinTaxAcc,
        totalCreditsModules1MathEcoStat,
        totalCreditsModules2MathEcoStat,
        setIsDialogOpen,
        setTotalCreditsModules1,
        setTotalCreditsModules2,
        setTotalCreditsModules1FinTaxAcc,
        setTotalCreditsModules2FinTaxAcc,
        setTotalCreditsModules3FinTaxAcc,
        setTotalCreditsModules1MathEcoStat,
        setTotalCreditsModules2MathEcoStat,
        changeLanguage,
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
