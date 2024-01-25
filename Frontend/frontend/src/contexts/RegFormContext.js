// RegFormContext.js
import React, { createContext, useContext, useState } from "react";

const RegFormContext = createContext();

export const RegFormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    module1: {},
    module2: {},
    module3: {},
    module4: {},
    module5: {},
    module6: {},
  });

  const handleModuleChange = (moduleName, data) => {
    setFormData((prevData) => ({
      ...prevData,
      [moduleName]: { ...prevData[moduleName], ...data },
    }));
  };

  return (
    <RegFormContext.Provider value={{ formData, handleModuleChange }}>
      {children}
    </RegFormContext.Provider>
  );
};

export const useRegFormContext = () => {
  const context = useContext(RegFormContext);
  if (!context) {
    throw new Error("useRegFormContext must be used within a RegFormProvider");
  }
  return context;
};
