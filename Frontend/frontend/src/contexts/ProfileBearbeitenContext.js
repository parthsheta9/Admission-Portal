// FormProvider.js
import React, { createContext, useContext, useState } from "react";

const FormContext = createContext();

export const useFormContext = () => useContext(FormContext);

const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    lastName: "",
    firstName: "",
    gender: "",
    dateOfBirth: "",
    countryOfBirth: "",
    placeOfBirth: "",
    nationality: "",
    streetAndNumber: "",
    addressAddition: "",
    country: "Germany",
    postalCode: "37073",
    city: "Göttingen",
    phoneNumber: "",
    degreeType: "previousBachelor",
    degreeOther: "",
    degreeProgramName: "",
    collegeName: "",
    collegePlace: "",
    collegeType: "previousUniversity",
    collegeTypeOther: "",
    collegeCountry: "",
    gradingSystem: "German",
    finalGrade: "",
    highestPossibleGrade: "",
    lowestPassingGrade: "",
    degreeCompleted: "No",
    creditsAccomplished: "",
    degreeCertificate: "No",
    otherDegrees: "No",
    certificateCountry: "",
    certificateType: "",
    awardDate: "2023-11-23",
    schoolName: "",
    placeOfAcquisition: "",
    educationDuration: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <FormContext.Provider value={{ formData, handleChange }}>
      {children}
    </FormContext.Provider>
  );
};

export default FormProvider;
