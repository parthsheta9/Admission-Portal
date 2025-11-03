import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Logo from "../../components/Logo/Logo";
import ProfileBearbeiten from "./ProfileBearbeiten/ProfileBearbeiten";
import "../../Utility/i18n_language";
import CourseSelect from "./CourseSelection/CourseSelection";
import Page1 from "./ApplicationPages/Page1";
import Page2 from "./ApplicationPages/Page2";
import Page3 from "./ApplicationPages/Page3";
import Page4 from "./ApplicationPages/Page4";

import ExtraDocs from "./ApplicationPages/ExtraDocs";
import { useToastError } from "../../contexts/ToastErrorContext";
import { useTranslation } from "react-i18next";

const UserPages = ({ userId }) => {
  const { showToastError, showToastSuccess } = useToastError();

  const { t, i18n } = useTranslation();

  useEffect(() => {
    const onUnhandledRejection = (event) => {
      const err = event.reason;
      const msg =
        err?.response?.data?.message || err?.message || t("UNEXPECTED_ERROR");
      showToastError(msg);
      event.preventDefault?.(); // stops default red error overlay
    };
    window.addEventListener("unhandledrejection", onUnhandledRejection);
    return () =>
      window.removeEventListener("unhandledrejection", onUnhandledRejection);
  }, [t, showToastError]);
  return (
    <div>
      <>
        <Routes>
          <Route path="/course" element={<CourseSelect userId={userId} />} />
          <Route path="/course/App_page1" element={<Page1 userId={userId} />} />
          <Route path="/course/App_page2" element={<Page2 userId={userId} />} />
          <Route path="/course/App_page3" element={<Page3 userId={userId} />} />
          <Route path="/course/App_page4" element={<Page4 userId={userId} />} />

          <Route
            path="edit-profile"
            element={<ProfileBearbeiten userId={userId} />}
          />
          <Route path="*" element={<Navigate to="/user/course" replace />} />
        </Routes>
      </>
    </div>
  );
};

export default UserPages;
