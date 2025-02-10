import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-solid-svg-icons";
import { faAddressCard } from "@fortawesome/free-regular-svg-icons";
import { faMortarBoard } from "@fortawesome/free-solid-svg-icons";
import { faUniversity } from "@fortawesome/free-solid-svg-icons";
import { faFolder } from "@fortawesome/free-solid-svg-icons";
import "./NavBarUserPages.css";

const NavBarUserPages = ({
  Nav1,
  Nav2,
  Nav3,
  editProfile,
  AddressCard,
  MortarBoard,
  University,
  Folder,
}) => {
  return (
    <div className="iconBar">
      <div className="NavBarUserPages-element">
        <Link to="/Course-Selection">
          <FontAwesomeIcon className="icon-size" icon={faHome} color="white" />
        </Link>
      </div>
      <div
        className="NavBarUserPages-element"
        style={{ backgroundColor: AddressCard }}
      >
        <Link to={editProfile}>
          <FontAwesomeIcon
            className="icon-size"
            icon={faAddressCard}
            color="white"
          />
        </Link>
      </div>
      <div
        className="NavBarUserPages-element"
        style={{ backgroundColor: MortarBoard }}
      >
        <Link to={Nav1}>
          <FontAwesomeIcon
            className="icon-size"
            icon={faMortarBoard}
            color="white"
          />
        </Link>
      </div>
      <div
        className="NavBarUserPages-element"
        style={{ backgroundColor: University }}
      >
        <Link to={Nav2}>
          <FontAwesomeIcon
            className="icon-size"
            icon={faUniversity}
            color="white"
          />
        </Link>
      </div>
      <div
        className="NavBarUserPages-element"
        style={{ backgroundColor: Folder }}
      >
        <Link to={Nav3}>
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
