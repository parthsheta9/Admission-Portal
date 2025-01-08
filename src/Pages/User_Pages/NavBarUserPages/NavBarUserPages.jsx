import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-solid-svg-icons";
import { faAddressCard } from "@fortawesome/free-regular-svg-icons";
import { faMortarBoard } from "@fortawesome/free-solid-svg-icons";
import { faUniversity } from "@fortawesome/free-solid-svg-icons";
import { faFolder } from "@fortawesome/free-solid-svg-icons";
import "./NavBarUserPages.css";

const NavBarUserPages = ({ coursePage, navBarBackgroundColor }) => {
  return (
    <div className="iconBar">
      <div className="NavBarUserPages-element">
        <Link to="/Course-Selection">
          <FontAwesomeIcon className="icon-size" icon={faHome} color="white" />
        </Link>
      </div>
      <div className="NavBarUserPages-element">
        <Link to="/edit-profile">
          <FontAwesomeIcon
            className="icon-size"
            icon={faAddressCard}
            color="white"
          />
        </Link>
      </div>
      <div
        className="NavBarUserPages-element"
        style={{ backgroundColor: "#8ab8cf" }}
      >
        <Link to={coursePage}>
          <FontAwesomeIcon
            className="icon-size"
            icon={faMortarBoard}
            color="white"
          />
        </Link>
      </div>
      <div
        className="NavBarUserPages-element"
        style={{ backgroundColor: navBarBackgroundColor }}
      >
        <Link>
          <FontAwesomeIcon
            className="icon-size"
            icon={faUniversity}
            color="white"
          />
        </Link>
      </div>
      <div
        className="NavBarUserPages-element"
        style={{ backgroundColor: "#C8C8C8" }}
      >
        <Link>
          <FontAwesomeIcon
            className="icon-size"
            icon={faFolder}
            color="white"
          />
        </Link>
      </div>
    </div>
  );
};

export default NavBarUserPages;
