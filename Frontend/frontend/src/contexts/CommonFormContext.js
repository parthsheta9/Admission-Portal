import React, { createContext, useState, useContext } from "react";

const CommonFormContext = createContext();

export function CommonFormContextProvider({ children }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <CommonFormContext.Provider value={{ isDialogOpen, setIsDialogOpen }}>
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
