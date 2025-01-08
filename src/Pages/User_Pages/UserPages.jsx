import React, { useState } from "react";
import { Link, Routes, Route } from "react-router-dom";
import Logo from "../../components/Logo/Logo";
import CourseSelection from "./CourseSelection/CourseSelection";
import ProfileBearbeiten from "./ProfileBearbeiten/ProfileBearbeiten";
import MathEcoStat from "./Courses/MathEcoStat/MathEcoStat";
import FinTaxAcc from "./Courses/FinTaxAcc/FinTaxAcc";
import CourseRegistrationForm from "./Courses/CourseRegistrationForm/CourseRegistrationForm";
import FTAFurtherInformation from "./Courses/FinTaxAcc/FTAFurtherInformation";
import CreateAccount from "./CreateAccount";
import LoginPage from "./LoginPage";
import ForgotPassword from "./ForgotPassword";
import FTADocUpload from "./Courses/FinTaxAcc/FTADocUpload";
import "../../Utility/i18n_language";
import DynamicForm from "./Courses/DynamicForm";
import CourseSelect from "./CourseSelection/CourseSelect";
import ApplicationPage1 from "./ApplicationPages/ApplicationPage1";
import ApplicationPage2 from "./ApplicationPages/ApplicationPage2";
import ApplicationPage3 from "./ApplicationPages/ApplicationPage3";
import Page1 from "./ApplicationPages/Page1";
import Page2 from "./ApplicationPages/Page2";
import Page3 from "./ApplicationPages/Page3";

const UserPages = () => {
  return (
    <div>
      <Logo />
      <>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/course" element={<CourseSelect />} />
          <Route path="/course/App_page1" element={<Page1 />} />
          <Route path="/course/App_page2" element={<Page2 />} />
          <Route path="/course/App_page3" element={<Page3 />} />
          <Route path="/course/page1" element={<ApplicationPage1 />} />
          <Route path="/course/page2" element={<ApplicationPage2 />} />
          <Route path="/course/page3" element={<ApplicationPage3 />} />
          <Route path="/Course-Selection" element={<CourseSelection />} />
          <Route path="/edit-profile" element={<ProfileBearbeiten />} />
          <Route path="/FinTaxAcc" element={<FinTaxAcc />} />
          <Route path="/testing" element={<DynamicForm />}></Route>
          <Route
            path="/FinTaxAcc/further-information"
            element={<FTAFurtherInformation />}
          />
          <Route
            path="/FinTaxAcc/further-information/Doc_upload"
            element={<FTADocUpload />}
          />
          <Route path="/MathEcoStat" element={<MathEcoStat />} />

          <Route path="/CourseRegForm" element={<CourseRegistrationForm />} />

          <Route path="/Create-an-account" element={<CreateAccount />} />
          <Route path="/Forgot-Password" element={<ForgotPassword />} />
        </Routes>
      </>
    </div>
  );
};

export default UserPages;
