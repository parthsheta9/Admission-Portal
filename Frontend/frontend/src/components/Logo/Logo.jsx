import React from "react";
import "./Logo.css";
import logo from "../../Resources/logo.svg";

const Logo = () => {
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
            src="http://134.76.17.234/img/siegel.svg"
            alt="Overlay"
            className="overlay-image"
          />
          <h3>Wirtschaftswissenschaftliche Fakultät</h3>
        </div>
      </div>
    </div>
  );
};

export default Logo;
