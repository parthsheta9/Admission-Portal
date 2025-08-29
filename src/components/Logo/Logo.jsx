import React from "react";
import "./Logo.css";
import { useTranslation } from "react-i18next";

const Logo = () => {
  const { t } = useTranslation();
  return (
    <div>
      <div className="header-container">
        <img
          src="https://www.uni-goettingen.de/img/redesign/logo.svg"
          alt="Background"
          className="background-image"
        />
        <div className="image-container">
          <img
            src="https://www.uni-goettingen.de/img/redesign/siegel.svg"
            alt="Uni-Siegel"
            className="overlay-image"
          />
          <h3>{t("FACULTY_NAME")}</h3>
        </div>
      </div>
    </div>
  );
};

export default Logo;
