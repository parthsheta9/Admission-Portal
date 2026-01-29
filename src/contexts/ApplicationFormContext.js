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
    const storedCourseNameDe = localStorage.getItem("selectedCourseNameDe") || "";
    const storedCourseNameEn = localStorage.getItem("selectedCourseNameEn") || "";
    const preferred = i18n.language === "de" ? storedCourseNameDe : storedCourseNameEn;
    const fallback = i18n.language === "de" ? storedCourseNameEn : storedCourseNameDe;
    const nextCourseName = preferred || fallback;

    if (nextCourseName && nextCourseName !== courseName) {
      setCourseName(nextCourseName);
    }
  }, [applicationId, i18n.language, courseName]);

  useEffect(() => {
    if (applicationId) {
      localStorage.setItem("applicationId", applicationId);
    } else {
      localStorage.removeItem("applicationId");
    }
  }, [applicationId]);

  useEffect(() => {
    setTranslatedCourseName(courseName);
  }, [courseName]);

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
