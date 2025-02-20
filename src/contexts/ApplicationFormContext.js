import { createContext, useContext, useState, useEffect } from "react";

const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {
  const [applicationId, setApplicationId] = useState(() => {
    return localStorage.getItem("applicationId") || null;
  });

  useEffect(() => {
    if (applicationId) {
      localStorage.setItem("applicationId", applicationId);
    }
  }, [applicationId]);

  return (
    <ApplicationContext.Provider value={{ applicationId, setApplicationId }}>
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplicationForm = () => useContext(ApplicationContext);
