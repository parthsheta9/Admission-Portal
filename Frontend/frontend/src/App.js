import React from "react";

import "./App.css";

import LoginPage from "./Pages/User_Pages/LoginPage";
import AdmissionForm from "./components/AdmissionForm/AdmissionForm";
import UserPages from "./Pages/User_Pages/UserPages";
import CourseRegistrationForm from "./Pages/User_Pages/Courses/CourseRegistrationForm/CourseRegistrationForm";
import CreateAccount from "./Pages/User_Pages/CreateAccount";
import ForgotPassword from "./Pages/User_Pages/ForgotPassword";
import FTAFurtherInformation from "./Pages/User_Pages/Courses/FinTaxAcc/FTAFurtherInformation";
import ProfileBearbeiten from "./Pages/User_Pages/ProfileBearbeiten/ProfileBearbeiten";

function App() {
  return (
    <div>
      <UserPages />
    </div>
  );
}

export default App;
