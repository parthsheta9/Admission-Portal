import React, { useContext, createContext, useState } from "react";

const FinTaxAccContext = createContext();

export const FinTaxAccContextProvider = ({ children }) => {
  const [formData, setFormData] = useState({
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
  });

  const [totalCreditsModules1FinTaxAcc, setTotalCreditsModules1FinTaxAcc] =
    useState(0);
  const [totalCreditsModules2FinTaxAcc, setTotalCreditsModules2FinTaxAcc] =
    useState(0);
  const [totalCreditsModules3FinTaxAcc, setTotalCreditsModules3FinTaxAcc] =
    useState(0);

  return (
    <FinTaxAccContext.Provider
      value={{
        formData,
        totalCreditsModules1FinTaxAcc,
        totalCreditsModules2FinTaxAcc,
        totalCreditsModules3FinTaxAcc,
        setFormData,
        setTotalCreditsModules1FinTaxAcc,
        setTotalCreditsModules2FinTaxAcc,
        setTotalCreditsModules3FinTaxAcc,
      }}
    >
      {children}
    </FinTaxAccContext.Provider>
  );
};

export const useFinTaxAccData = () => useContext(FinTaxAccContext);
