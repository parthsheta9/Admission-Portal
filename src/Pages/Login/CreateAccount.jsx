// CreateAccount.jsx
import React, { useState } from "react";
import "./LoginPage.css";
import EnglishLogo from "../../Resources/gb.png";
import GermanLogo from "../../Resources/ger.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Footer from "../../components/Footer/Footer";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { library } from "@fortawesome/fontawesome-svg-core";
import { Link } from "react-router-dom";
import { useSignup } from "../../Hooks/useAuth";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAuth } from "../../contexts/AuthContext";
import { useTranslation } from "react-i18next";
import { useToastError } from "../../contexts/ToastErrorContext";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

const CreateAccount = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [errors, setErrors] = useState({});
  const [repeatPassword, setRepeatPassword] = useState("");
  const { changeLanguage } = useAuth();
  library.add(fab);
  const { t } = useTranslation();
  const { showToastError, showToastSuccess } = useToastError();
  const signup = useSignup();

  const validatePassword = (password, usernameOrEmail) => {
    if (!password) return t("PASSWORD_REQUIRE");
    if (password.length < 8) return t("PASSWORD_LENGTH");
    if (/^\d+$/.test(password)) return t("PASSWORD_NUMERIC");
    if (["12345678", "password", "qwerty"].includes(password.toLowerCase()))
      return t("PASSWORD_COMMON");

    if (
      usernameOrEmail &&
      password.toLowerCase().includes(usernameOrEmail.toLowerCase())
    )
      return t("PASSWORD_SIMILAR");

    return ""; // Valid password
  };

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = t("EMAIL_REQUIRE");
    } else if (!emailRegex.test(email)) {
      newErrors.email = t("VALID_EMAIL");
    }

    // Password validation
    if (!password) {
      newErrors.password = t("PASSWORD_REQUIRE");
    } else if (password.length < 8) {
      newErrors.password = t("PASSWORD_LENGTH");
    }

    if (password !== repeatPassword) {
      newErrors.repeatPassword = t("PASS_NOT_MATCH");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      showToastError(t("CORRECT_ERROR"));
      return;
    }
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    const error = validatePassword(trimmedPassword, trimmedEmail);
    if (error) {
      setPasswordError(error);
      showToastError(error); // Optional: visual feedback
      return;
    }
    try {
      await signup.mutateAsync({ email, password });
      showToastSuccess(t("ACCOUNT_CREATION"));
    } catch (error) {
      showToastError(error.response?.data?.message || t("SIGNUP_FAILED"));
    }
  };

  return (
    <div>
      <div className="loginPage-container">
        <div className="login-form-container">
          <div>
            <svg
              style={{ height: "200px", width: "420px", marginTop: "30px" }}
              width="210mm"
              viewBox="0 60 210 100"
              version="1.1"
              id="icon"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs id="defs2" />
              <g id="icon1">
                <path
                  style={{
                    fill: "none",
                    stroke: "#000",
                    strokeWidth: "0.264583px",
                    strokeLinecap: "butt",
                    strokeLinejoin: "miter",
                    strokeOpacity: 1,
                  }}
                  d="M 0.17848558,147.96454 H 75.142428 l 3.034255,-3.39122 0.713941,-1.96335 0.713943,-1.24939 1.249397,-0.35698 1.427885,-3.74819 2.320314,-2.14183 0.892426,-1.78486 4.640625,-0.71394 2.85577,-3.74819 3.21274,-7.13943 2.855769,-6.60396 -0.892426,-2.32032 -2.141828,-3.74819 -1.2494,-1.60637 -1.070912,-4.64063 -1.963343,-2.4988 1.070914,-5.533051 2.141829,-1.249397 2.320311,-3.21274 1.070914,-2.141829 2.320308,-0.713941 1.07092,-0.535458 1.78485,-1.784855 1.42789,-1.963341 2.14182,-1.784855 1.60637,-1.60637 0.35698,-1.60637 -1.78486,-0.892429 -1.42788,-2.677285 v -2.320311 l 0.71394,-1.96334 2.85577,-2.677285 2.14182,-0.713944 2.14183,0.892429 0.71394,1.070915 3.21274,-2.498799 2.67729,-0.178486 4.81911,0.892429 3.7482,2.320312 1.78485,2.320313 1.60637,4.283652 0.17849,1.963343 -0.89243,1.60637 -1.07091,0.713941 v 1.606371 l -0.44622,1.338643 -1.60637,1.070912 -1.78485,1.160155 -0.71395,2.141829 -0.53545,2.409555 h -1.42789 l -0.80318,0.08924 -0.98167,0.6247 -0.71395,-0.446212 -0.6247,-0.178488 -0.0892,1.427885 h -0.89243 l -0.80318,0.178485 -0.71394,1.2494 -1.96335,0.08924 -1.60637,-1.60637 -1.24939,-1.784856 -2.58805,2.498797 -0.80318,2.141828 0.80318,1.517126 2.23107,1.160156 2.05259,0.713944 1.2494,1.070914 0.80318,2.855768 0.98167,1.51713 2.94502,2.14183 0.89242,2.32031 -0.0892,2.32031 -0.80318,2.05259 -0.6247,1.42788 0.17848,1.07092 -0.6247,1.69561 0.0892,1.2494 0.89243,3.30198 0.35697,4.01593 0.6247,1.96334 2.14183,1.78485 0.80319,1.42789 0.98167,-1.07091 1.60637,-0.71396 1.2494,-1.87409 1.69561,-0.80318 2.23107,-0.26773 2.67728,0.35697 2.40956,1.51713 1.78485,1.6956 3.48047,1.42789 2.14183,1.51712 0.6247,0.98168 0.17848,0.62469 -1.78485,-0.71394 1.69561,2.14183 -6.87169,-0.80319 -1.60637,0.26773 -1.51713,0.53546 -0.6247,0.71394 -0.35697,0.0892 -1.33864,0.26773 0.17848,4.81911 -2.14183,2.05259 -1.87409,1.42788 -1.2494,0.44622 -1.2494,0.35697 -0.6247,2.05258 v 1.07092 l 83.53125,-0.0892"
                  id="path136"
                />
              </g>
            </svg>
          </div>
          <h2
            style={{
              marginBottom: "80px",
              marginTop: "20px",
              fontSize: "45px",
              color: "#31708f",
              fontWeight: "normal",
            }}
          >
            {t("CREATE_ACCOUNT")}
          </h2>

          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              justifyContent: "center",
              alignItems: "center",
              margin: "10px",
              width: "100px",
              height: "450px",
              noValidate: true,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <label
                style={{
                  width: "420px",
                  height: "40px",
                  marginRight: "70px",
                  marginBottom: "20px",
                }}
              >
                {t("EMAIL")}
              </label>
              <input
                className="input"
                type="email"
                value={email}
                style={{
                  fontSize: "22px",
                  width: "420px",
                  backgroundColor: errors.email ? "#F8E4E4" : "#F6F6F6",
                  border: errors.email
                    ? "2px solid #a94442"
                    : "2px solid #696969",
                }}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: "" });
                }}
              />
              {errors.email && (
                <p
                  style={{
                    color: "#a94442",
                    marginTop: "5px",
                    fontSize: "14px",
                  }}
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <label
                style={{
                  width: "420px",
                  height: "40px",
                  marginRight: "70px",
                  marginBottom: "20px",
                }}
              >
                {t("PASSWORD")}
              </label>
              <div
                style={{
                  position: "relative",
                  width: "420px",
                  marginRight: "70px",
                }}
              >
                <input
                  className="input"
                  type={showPassword1 ? "text" : "password"}
                  style={{
                    fontSize: "22px",
                    width: "420px",
                    backgroundColor:
                      errors.password || passwordError ? "#F8E4E4" : "#F6F6F6",
                    border:
                      errors.password || passwordError
                        ? "2px solid #a94442"
                        : "2px solid #696969",
                  }}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: "" });
                  }}
                />
                <span
                  onClick={() => setShowPassword1((prev) => !prev)}
                  style={{
                    position: "absolute",
                    right: "-50px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    cursor: "pointer",
                  }}
                >
                  <FontAwesomeIcon icon={showPassword1 ? faEyeSlash : faEye} />
                </span>
              </div>
              {errors.password && (
                <p
                  style={{
                    color: "#a94442",
                    marginTop: "5px",
                    fontSize: "14px",
                  }}
                >
                  {errors.password}
                </p>
              )}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <label
                style={{
                  width: "420px",
                  height: "40px",
                  marginRight: "70px",
                  marginBottom: "20px",
                }}
              >
                {t("REP_PASSWORD")}
              </label>
              <div
                style={{
                  position: "relative",
                  width: "420px",
                  marginRight: "70px",
                }}
              >
                <input
                  className="input"
                  type={showPassword2 ? "text" : "password"}
                  style={{
                    fontSize: "22px",
                    width: "100%",
                    backgroundColor: errors.repeatPassword
                      ? "#F8E4E4"
                      : "#F6F6F6",
                    border: errors.repeatPassword
                      ? "2px solid #a94442"
                      : "2px solid #696969",
                  }}
                  value={repeatPassword}
                  onChange={(e) => {
                    setRepeatPassword(e.target.value);
                    if (errors.repeatPassword)
                      setErrors({ ...errors, repeatPassword: "" });
                  }}
                />
                <span
                  onClick={() => setShowPassword2((prev) => !prev)}
                  style={{
                    position: "absolute",
                    right: "-50px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    cursor: "pointer",
                  }}
                >
                  <FontAwesomeIcon icon={showPassword2 ? faEyeSlash : faEye} />
                </span>
              </div>
              {errors.repeatPassword && (
                <p
                  style={{
                    color: "#a94442",
                    marginTop: "5px",
                    fontSize: "14px",
                  }}
                >
                  {errors.repeatPassword}
                </p>
              )}
            </div>

            <div>
              <button
                type="submit"
                className="save-btn"
                style={{
                  backgroundColor: "#56baed",
                  height: "70px",
                  width: "420px",
                  fontSize: "22px",
                  borderRadius: "10px",
                  padding: "15px 0px",
                  cursor: "pointer",
                  marginBottom: "40px",
                  marginTop: "30px",
                  boxShadow: "0 10px 30px 0 rgba(95, 186, 233, 0.4)",
                  border: "none",
                }}
                disabled={signup.isPending}
              >
                {signup.isPending ? "..." : t("SAVE_NEW_ACCOUNT")}
              </button>
            </div>
          </form>

          <div
            style={{
              display: "flex",
              gap: "15px",
              justifyContent: "center",
              alignItems: "center",
              padding: "25px",
            }}
          >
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

          <div
            style={{
              backgroundColor: "#f6f6f6",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "16px",
                height: "120px",
                padding: "25",
              }}
            >
              <Link to="/" className="account-details">
                {t("ALREADY_ACCOUNT")}
              </Link>
              <p className="account-details">/</p>
              <Link to="/Forgot-Password" className="account-details">
                {t("FORGOT_PASSWORD")}
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CreateAccount;
