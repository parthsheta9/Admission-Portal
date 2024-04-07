import React, { useContext } from "react";
import Logo from "../components/Logo/Logo";
import "./LoginPage.css";
import EnglishLogo from "../Resources/gb.png";
import GermanLogo from "../Resources/ger.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF } from "@fortawesome/free-brands-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { library } from "@fortawesome/fontawesome-svg-core";

const LoginPage = () => {
  library.add(fab);
  return (
    <div>
      <Logo />
      <div className="loginPage-container">
        <div className="login-form-container">
          <img />
          <h2
            style={{
              marginBottom: "80px",
              marginTop: "40px",
              color: "#31708f",
              fontSize: "30px",
              fontWeight: "normal",
            }}
          >
            Bewerbung
          </h2>
          <form
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              justifyContent: "center",
              alignItems: "center",
              margin: "10px",
              width: "100px",
              height: "300px",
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
              <label style={{ width: "383px", height: "57px" }}>
                E-mail Address
              </label>
              <input className="input" type="text"></input>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <label style={{ width: "383px", height: "57px" }}>Password</label>
              <input className="input" type="password"></input>
            </div>
            <div>
              <button className="save-btn">Login</button>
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
                gap: "5px",
                justifyContent: "center",
                alignItems: "center",
                padding: "25px",
              }}
            >
              <img className="languange-option" src={GermanLogo} />
              <img className="languange-option" src={EnglishLogo} />
            </div>
            {/**
             *
             *
             *
             */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <a>ACCOUNT ERSTELLEN / </a>
              <a>PASSWORT VERGESSEN?</a>
            </div>
            {/**
             *
             *
             *
             */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "20px",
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
              <div className="icon-element">
                <FontAwesomeIcon
                  style={{ color: "#56baed" }}
                  icon={["fab", "readme"]}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

/**
 *  let { loginUser } = useContext(AuthContext);
 *  <form onSubmit={loginUser}>
        <input type="text" name="username" placeholder="Enter Username" />
        <input type="password" name="password" placeholder="Enter Password" />
        <input type="submit" />
      </form> */
