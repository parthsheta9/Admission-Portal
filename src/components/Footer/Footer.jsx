import React from "react";
import "./Footer.css";
import { useState} from "react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  const [year, setYear] = useState(new Date().getFullYear());
  return (
    <footer className="footer-container">
        <div className="div-with-text">
          <div className="overlay-text">
            <p>
              <a
                className="footer-links"
                href="https://www.uni-goettingen.de/de/439479.html"
              >
                {t("DATA_PROTECTION")} {""}
              </a>
              &amp; {""}
              <a
                className="footer-links"
                href="https://www.uni-goettingen.de/de/80111.html"
              >
                {t("LEGAL_NOTICE")}
              </a>
            </p>
            <p>
              {year} © {""}
              <a
                className="footer-links"
                href="https://www.uni-goettingen.de/de/2165.html"
              >
                {t("FACULTY_NAME")}
              </a>
            </p>
          </div>
        </div>
      </footer>
  );
};

export default Footer;
