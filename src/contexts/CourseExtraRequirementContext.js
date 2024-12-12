import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const CourseExtraRequirementsContext = createContext();

export const CourseExtraRequirementsProvider = ({ children }) => {
  const [additionalFields, setAdditionalFields] = useState([]);

  useEffect(() => {
    async function fetchFields() {
      try {
        const response = await axios.get("/api/requirements"); // URL API
        setAdditionalFields(response.data);
      } catch (error) {
        console.error("Error fetching additional fields:", error);
      }
    }
    fetchFields();
  }, []);

  return (
    <CourseExtraRequirementsContext.Provider value={{ additionalFields }}>
      {children}
    </CourseExtraRequirementsContext.Provider>
  );
};

export const useExtraRequirementsFormFields = () =>
  useContext(CourseExtraRequirementsContext);

{
  /**
   * in useState
   *  {
      name: "additionalModule1",
      label: "Additional Module 1 Credits",
      options: [
        { value: "", label: "Select" },
        { value: "yes", label: "Yes" },
        { value: "no", label: "No" },
      ],
    },
    {
      name: "additionalModule2",
      label: "Additional Module 2 Credits",                                                             
      options: [
        { value: "", label: "Select" },                                                                                                                                                                                                                                                                                                                             
        { value: "yes", label: "Yes" },                                 
        { value: "no", label: "No" },
      ],
    }, */
}
