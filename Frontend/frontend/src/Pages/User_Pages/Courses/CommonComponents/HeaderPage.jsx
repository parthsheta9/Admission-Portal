import React from "react";
import { useCommonFormContext } from "../../../../contexts/CommonFormContext";
import GermanLogo from "../../../../Resources/ger.png";
import EnglishLogo from "../../../../Resources/gb.png";

const HeaderPage = ({ headerText, centerElements }) => {
  const { changeLanguage } = useCommonFormContext();
  return (
    <div className="header-text">
      <div className="info-text">
        {headerText && <div className="center-text">{headerText}</div>}
        {centerElements && (
          <div className="center-elements">
            {centerElements.map((element, index) => (
              <div key={index} className="center-element">
                {element}
              </div>
            ))}
          </div>
        )}
        <div className="nav-elements">
          <div className="nav-element" onClick={() => changeLanguage("de")}>
            <img className="language-option" src={GermanLogo} />
          </div>
          <div className="nav-element" onClick={() => changeLanguage("en")}>
            <img className="language-option" src={EnglishLogo} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderPage;
