import React from "react";
import GermanLogo from "../../../../Resources/ger.png";
import EnglishLogo from "../../../../Resources/gb.png";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../../../contexts/AuthContext";

const HeaderPage = ({ headerText, centerElements, hideLanguageSwitch }) => {
  const { t, i18n } = useTranslation();
  const { changeLanguage } = useAuth();

  return (
    <div className="header-text">
      <div className="info-text">
        {/* Render header text if present */}
        {headerText && <p className="center-text">{headerText}</p>}

        {centerElements && centerElements.length > 0 && (
          <div className="center-elements">
            {centerElements.map((element, index) => (
              <div key={index} className="center-element">
                {element}
              </div>
            ))}
          </div>
        )}

        {/* Language switch buttons */}
        {!hideLanguageSwitch && (
          <div className="nav-elements">
            <div className="nav-element" onClick={() => changeLanguage("de")}>
              <img className="language-option" src={GermanLogo} alt="German" />
            </div>
            <div className="nav-element" onClick={() => changeLanguage("en")}>
              <img
                className="language-option"
                src={EnglishLogo}
                alt="English"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeaderPage;
