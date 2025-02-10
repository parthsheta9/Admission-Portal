// LoginPage.jsx
import React, { useState } from "react";
import "./LoginPage.css";
import EnglishLogo from "../../Resources/gb.png";
import GermanLogo from "../../Resources/ger.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF } from "@fortawesome/free-brands-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { library } from "@fortawesome/fontawesome-svg-core";
import FooterImage from "../../Resources/footer.png";
import { Link } from "react-router-dom";
import { useLogin } from "../../Hooks/useAuth";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const loginMutation = useLogin();
  library.add(fab);
  const { t } = useTranslation();
  const { changeLanguage, login: authLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      if (!trimmedEmail) setEmailError("Email is required");
      if (!trimmedPassword) setPasswordError("Password is required");

      toast.error("Please complete all required fields to proceed.", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        style: { backgroundColor: "red", color: "white" },
      });
      return;
    }

    try {
      const response = await loginMutation.mutateAsync({
        email: trimmedEmail,
        password: trimmedPassword,
      });

      if (response?.error === "INVALID_CREDENTIALS") {
        setEmailError("Invalid email or password");
        setPasswordError("Invalid email or password");
        toast.error("Invalid email or password. Please try again.");
        return;
      }

      if (response?.data) {
        authLogin(response.data);
        if (response?.data?.role === "Applicant") {
          navigate("/user");
          toast.success("Login successful! Welcome back.", {
            position: "top-right",
            style: { backgroundColor: "#56baed", color: "white" },
          });
        } else if (response?.data?.role === "Faculty") {
          navigate("/admin");
          toast.success("Login successful! Welcome back.", {
            position: "top-right",
            style: { backgroundColor: "#56baed", color: "white" },
          });
        } else {
          console.error("Unexpected user role:", response?.data?.role);
          toast.error("Login successful but role not recognized", {
            position: "top-right",
            style: { backgroundColor: "red", color: "white" },
          });
        }
      }
    } catch (error) {
      console.error("Login Error Details:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        fullError: error,
      });

      if (!error.response) {
        toast.error("Server unreachable. Please try again later.");
      } else if (error.response.status === 400) {
        if (error.response.data?.message === "Invalid credentials") {
          toast.error("Email or password is incorrect. Please try again.", {
            position: "top-right",
            style: { backgroundColor: "#F8E4E4", color: "#a94442" },
          });
        } else {
          toast.error(
            error.response.data?.message ||
              "Login failed. Please check your credentials."
          );
        }
      } else if (error.response.status === 500) {
        toast.error("Internal server error. Please try again later.");
      } else {
        toast.error(error.message || "Login failed. Please try again.");
      }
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
              marginBottom: "100px",
              marginTop: "20px",
              color: "#31708f",
              fontSize: "50px",
              fontWeight: "normal",
            }}
          >
            {t("APPLICATION")}
          </h2>
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "40px",
              justifyContent: "center",
              alignItems: "center",
              margin: "10px",
              width: "100px",
              height: "300px",
              marginBottom: "60px",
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
              <label style={{ width: "420px", height: "57px" }}>
                E-Mail Address
              </label>
              <input
                className="input"
                style={{
                  fontSize: "22px",
                  width: "420px",
                  backgroundColor: emailError ? "#F8E4E4" : "#F6F6F6",
                  border: emailError
                    ? "3px solid #a94442"
                    : "2.5px solid #696969",
                }}
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                }}
              />
              {emailError && (
                <p
                  style={{
                    color: "#a94442",
                    marginTop: "5px",
                    fontSize: "14px",
                  }}
                  role="alert"
                >
                  {emailError}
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
              <label style={{ width: "423px", height: "57px" }}>
                {t("PASSWORD")}
              </label>
              <input
                className="input"
                type="password"
                value={password}
                style={{
                  fontSize: "22px",
                  width: "420px",
                  backgroundColor: passwordError ? "#F8E4E4" : "#F6F6F6",
                  border: passwordError
                    ? "3px solid #a94442"
                    : "2.5px solid #696969",
                }}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                }}
              />
              {passwordError && (
                <p
                  style={{
                    color: "#a94442",
                    marginTop: "5px",
                    fontSize: "14px",
                  }}
                  role="alert"
                >
                  {passwordError}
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
                  marginBottom: "50px",
                  borderRadius: "10px",
                  boxShadow: "0 10px 30px 0 rgba(95, 186, 233, 0.4)",
                }}
                disabled={loginMutation.isPending}
              >
                {loginMutation.isPending ? "Logging in..." : "LOGIN"}
              </button>
            </div>
          </form>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              backgroundColor: "#f6f6f6",
              width: "100%",
            }}
          >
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
                <img
                  className="language-option"
                  src={GermanLogo}
                  alt="German"
                />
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
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "16px",
              }}
            >
              <Link to="/Create-an-account" className="account-details">
                {t("CREATE_ACCOUNT")}
              </Link>
              <p className="account-details">/</p>
              <Link to="/Forgot-Password" className="account-details">
                {t("FORGET_PASSWORD")} ?
              </Link>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "20px",
                marginBottom: "40px",
              }}
            >
              <div className="icon-element">
                <FontAwesomeIcon
                  style={{ color: "#56baed" }}
                  icon={faFacebookF}
                />
              </div>
              <div className="icon-element">
                <FontAwesomeIcon
                  style={{ color: "#56baed" }}
                  icon={["fab", "x-twitter"]}
                />
              </div>
              <div className="icon-element">
                <FontAwesomeIcon
                  style={{ color: "#56baed" }}
                  icon={["fab", "instagram"]}
                />
              </div>
              <a
                href="https://www.uni-goettingen.de/de/2165.html"
                className="icon-element"
              >
                <FontAwesomeIcon
                  style={{ color: "#56baed" }}
                  icon={["fab", "readme"]}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
      <footer className="footer-container">
        <div className="image-with-text">
          <img src={FooterImage} alt="footer-image" />
          <div className="overlay-text">
            <p>
              <a
                className="footer-links"
                href="https://www.uni-goettingen.de/de/439479.html"
              >
                Data protection {""}
              </a>
              &amp; {""}
              <a
                className="footer-links"
                href="https://www.uni-goettingen.de/de/79664.html"
              >
                legal notice
              </a>
            </p>
            <p>
              2024 © {""}
              <a
                className="footer-links"
                href="https://www.uni-goettingen.de/de/wirtschaftswissenschaftliche+fakult%C3%A4t/2165.html"
              >
                Faculty of Economics
              </a>
            </p>
          </div>
        </div>
      </footer>
      <ToastContainer />
    </div>
  );
};

export default LoginPage;
