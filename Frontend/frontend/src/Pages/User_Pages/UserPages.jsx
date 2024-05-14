import React from "react";
import { Link, Routes, Route } from "react-router-dom";
import Logo from "../../components/Logo/Logo";
import CourseSelection from "./CourseSelection/CourseSelection";
import ProfileBearbeiten from "./ProfileBearbeiten/ProfileBearbeiten";
import MathEcoStat from "./Courses/MathEcoStat/MathEcoStat";
import FinTaxAcc from "./Courses/FinTaxAcc/FinTaxAcc";
import CourseRegistrationForm from "./Courses/CourseRegistrationForm/CourseRegistrationForm";
import FTAFurtherInformation from "./Courses/FinTaxAcc/FTAFurtherInformation";
import { CourseRegistrationFormContext } from "../../contexts/CourseRegistrationFormContext";
import CreateAccount from "./CreateAccount";
import LoginPage from "./LoginPage";
import ForgotPassword from "./ForgotPassword";
const UserPages = () => {
  return (
    <CourseRegistrationFormContext>
      <Logo />

      <Routes>
        <Route path="/" element={<LoginPage />}></Route>
        <Route path="/Course-Selection" element={<CourseSelection />} />
        <Route path="/edit-profile" element={<ProfileBearbeiten />} />
        <Route path="/FinTaxAcc" element={<FinTaxAcc />} />
        <Route
          path="/FinTaxAcc/further-information"
          element={<FTAFurtherInformation />}
        />
        <Route path="/MathEcoStat" element={<MathEcoStat />} />

        <Route path="/CourseRegForm" element={<CourseRegistrationForm />} />

        <Route path="/Create-an-account" element={<CreateAccount />}></Route>
        <Route path="/Forgot-Password" element={<ForgotPassword />}></Route>
      </Routes>
    </CourseRegistrationFormContext>
  );
};

export default UserPages;
