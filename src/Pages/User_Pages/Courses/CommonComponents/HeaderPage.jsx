import React from "react";
import GermanLogo from "../../../../Resources/ger.png";
import EnglishLogo from "../../../../Resources/gb.png";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useLogout } from "../../../../Hooks/useAuth";
import { useToastError } from "../../../../contexts/ToastErrorContext";

const HeaderPage = ({
  headerText,
  centerElements,
  hideLanguageSwitch,
  homeButton,
  hideLogout,
  backPath,
}) => {
  const { logout: authLogout } = useAuth();
  const { t, i18n } = useTranslation();
  const { changeLanguage } = useAuth();

  const navigate = useNavigate();
  const { showToastError, showToastSuccess } = useToastError();

  const handleClick = () => {
    navigate("/user/course");
  };
  const handleBack = () => {
    if (backPath) {
      navigate(backPath);
    } else {
      navigate(-1);
    }
  };

  const logoutMutation = useLogout();
  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();

      // Clear auth context
      authLogout();

      // Navigate to login
      navigate("/login");

      showToastSuccess(t("LOGOUT_SUCCESS"));
    } catch (error) {
      console.error("Logout Error:", error);
      showToastError(t("FAILED_LOGOUT"));
    }
  };

  return (
    <div className="header-text">
      <div className="info-text">
        <div>
          <div
            onClick={handleBack}
            style={{
              color: "black",
              marginRight: "30px",
              marginLeft: "30px",
              fontSize: "30px",
            }}
          >
            <i className="fas fa-arrow-left fa-lg"></i>
          </div>
        </div>
        {homeButton && (
          <div>
            <button
              className="dynamic-input-btn"
              onClick={handleClick}
              style={{
                backgroundColor: "#337AB7",
                margin: "0px 40px 0px 40px",
                borderRadius: "14px",
              }}
            >
              Home
            </button>
          </div>
        )}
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
        {!hideLogout && (
          <div
            className="dynamic-input-btn"
            style={{
              backgroundColor: "#d9534f",
              height: "55px",
              borderRadius: "14px",
              margin: "0px 20px 0px 20px",
              cursor: "pointer",
            }}
          >
            <a
              type="button"
              onClick={handleLogout}
              style={{
                fontSize: "27px",
                fontWeight: "bold",
                padding: "20px",
                paddingBottom: "5px",
              }}
            >
              {t("LOGOUT")}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeaderPage;
