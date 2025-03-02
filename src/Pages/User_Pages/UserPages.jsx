import React from "react";
import { Routes, Route } from "react-router-dom";
import Logo from "../../components/Logo/Logo";
import ProfileBearbeiten from "./ProfileBearbeiten/ProfileBearbeiten";
import "../../Utility/i18n_language";
import CourseSelect from "./CourseSelection/CourseSelection";
import Page1 from "./ApplicationPages/Page1";
import Page2 from "./ApplicationPages/Page2";
import Page3 from "./ApplicationPages/Page3";

import Page4 from "./ApplicationPages/Page4";

const UserPages = ({ userId }) => {
  return (
    <div>
      <>
        <Routes>
          <Route path="/" element={<CourseSelect userId={userId} />} />
          <Route path="/course" element={<CourseSelect userId={userId} />} />
          <Route path="course/App_page1" element={<Page1 userId={userId} />} />
          <Route path="course/App_page2" element={<Page2 userId={userId} />} />
          <Route path="course/App_page3" element={<Page3 userId={userId} />} />
          <Route path="course/App_page4" element={<Page4 />} />

          <Route
            path="/edit-profile"
            element={<ProfileBearbeiten userId={userId} />}
          />
        </Routes>
      </>
    </div>
  );
};

export default UserPages;
