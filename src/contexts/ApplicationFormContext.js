import { createContext, useContext, useState } from "react";

const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {
  const [applicationId, setApplicationId] = useState(null);

  return (
    <ApplicationContext.Provider value={{ applicationId, setApplicationId }}>
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplicationForm = () => useContext(ApplicationContext);
