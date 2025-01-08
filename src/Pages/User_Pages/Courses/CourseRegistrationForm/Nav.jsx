import React from "react";
import "./Nav.css";

const Nav = () => {
  return (
    <div className="nav-container">
      <ul className="nav-links">
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#">Application Profile</a>
        </li>
        <li>
          <a href="#module&Language">Module and Language certificate</a>
        </li>
        <li>
          <a href="#Institute">Institute</a>
        </li>
        <li>
          <a href="#Files">Files</a>
        </li>
      </ul>
    </div>
  );
};

export default Nav;
