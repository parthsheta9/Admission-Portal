import { createContext, useContext, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {
  const { i18n, t } = useTranslation();
  const [applicationStatus, setApplicationStatus] = useState(null);

  const [applicationId, setApplicationId] = useState(() => {
    return localStorage.getItem("applicationId") || null;
  });

  const [courseName, setCourseName] = useState(
    localStorage.getItem("selectedCourseNameDe") || ""
  );

  const [translatedCourseName, setTranslatedCourseName] = useState(courseName);
  useEffect(() => {
    if (applicationId) {
      localStorage.setItem("applicationId", applicationId);
    } else {
      localStorage.removeItem("applicationId");
    }
  }, [applicationId]);

  useEffect(() => {
    // ✅ Update courseName dynamically when language changes
    const storedCourseNameDe = localStorage.getItem("selectedCourseNameDe");
    const storedCourseNameEn = localStorage.getItem("selectedCourseNameEn");

    if (i18n.language === "de") {
      setTranslatedCourseName(storedCourseNameDe || courseName);
    } else {
      setTranslatedCourseName(storedCourseNameEn || courseName);
    }
  }, [i18n.language, courseName]);

  return (
    <ApplicationContext.Provider
      value={{
        applicationId,
        setApplicationId,
        courseName,
        setCourseName,
        translatedCourseName,
        applicationStatus,
        setApplicationStatus,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplicationForm = () => useContext(ApplicationContext);
