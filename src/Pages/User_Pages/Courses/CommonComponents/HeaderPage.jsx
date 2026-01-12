import React from "react";
import GermanLogo from "../../../../Resources/ger.png";
import EnglishLogo from "../../../../Resources/gb.png";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useLogout } from "../../../../Hooks/useAuth";
import { useToastError } from "../../../../contexts/ToastErrorContext";
import "./Module.css";

const HeaderPage = ({
  headerText,
  centerElements,
  hideLanguageSwitch,
  homeButton,
  hideLogout,
  backPath,
}) => {
  const { logout: authLogout, user } = useAuth();
  console.log(user.firstname);
  const userObject = JSON.parse(sessionStorage.getItem("user") || "{}");
  const userFirstName = user.firstname ? user.firstname : "";
  const userLastName = user.lastname ? user.lastname : "";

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
      authLogout();
      localStorage.clear();
      sessionStorage.clear();
      navigate("/login");
      showToastSuccess(t("LOGOUT_SUCCESS"));
    } catch (error) {
      console.error("Logout Error:", error);
      showToastError(t("FAILED_LOGOUT"));
    }
  };

  const userIconStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    //  backgroundColor: "#337AB7",
    borderRadius: "100px",
    padding: "12px",
    color: "black",
    fontSize: "20px",
    fontWeight: "bold",
    marginLeft: "10px",
  };

  const iconButtonStyle = {
    background: "transparent",
    border: "3.5px solid black",
    borderRadius: "50%",
    width: "44px",
    height: "44px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer", // Hand-Cursor
    transition: "border-color 0.2s, box-shadow 0.2s, transform 0.05s",
    outline: "none",
    margin: "0px 20px 0px 20px",
  };

  return (
    <div className="header-text">
      <div className="info-text">
        <div style={{ display: "flex", marginLeft: "130px" }}>
          {homeButton && (
            <button
              type="button"
              onClick={handleBack}
              aria-label={t("BACK") || "Zurück"}
              style={{ ...iconButtonStyle, padding: "10px" }}
            >
              <i
                className="fas fa-arrow-left fa-lg bold-icon"
                aria-hidden="true"
              ></i>
            </button>
          )}
          {homeButton && (
            <button
              type="button"
              className="home-icon-button"
              onClick={handleClick}
              aria-label="Home"
              style={{ ...iconButtonStyle, padding: "10px" }}
            >
              <i className="fas fa-home fa-lg bold-icon" aria-hidden="true"></i>
            </button>
          )}
        </div>
        {user && (
          <div
            className="user-info"
            style={{
              display: "flex",
              alignItems: "center",
              marginRight: "70px",
            }}
          >
            <div
              style={{
                ...userIconStyle,
                fontSize: "22px",
                padding: "12px",
                marginLeft: "15px",
                marginRight: "10px",
                borderRadius: "50%",
                border: "3px solid black",
                marginRight: "15px",
              }}
            >
              <i class="fa-regular fa-user bold-icon"></i>
            </div>
            <span
              style={{
                fontSize: "30px",
                fontWeight: "bold",
                marginLeft: "10px",
                color: "#fff",
              }}
            >
              {userFirstName}, {userLastName}
            </span>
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
        <div
          className="dynamic-input-btn"
          style={{
            backgroundColor: "#d9534f",
            height: "35px",
            borderRadius: "14px",
            margin: "0px 20px 0px 20px",
            cursor: "pointer",
            marginRight: "140px",
          }}
        >
          <a
            type="button"
            onClick={handleLogout}
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              padding: "10px",
              paddingBottom: "5px",
            }}
          >
            {t("LOGOUT")}
          </a>
        </div>
      </div>
    </div>
  );
};

export default HeaderPage;
