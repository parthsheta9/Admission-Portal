import React, { useState } from "react";

import "./NavBar.css";
import { NavLink } from "react-router-dom";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav>
      <div className="menu" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <ul className={menuOpen ? "open" : ""}>
        <li>
          <NavLink to="/STUDIENGANGSVERWALTUNG">STUDIENGANGSVERWALTUNG</NavLink>
        </li>
        <li>
          <NavLink to="/MODULDATENBANK">MODULDATENBANK</NavLink>
        </li>
        <li>
          <NavLink to="/BEWERBUNGSVERWALTUNG">BEWERBUNGSVERWALTUNG</NavLink>
        </li>
        <li>
          <NavLink to="/AUSWAHLGESPRÄCHE">AUSWAHLGESPRÄCHE</NavLink>
        </li>
        <li>
          <NavLink to="/DOUBLEDEGREE">DOUBLEDEGREE</NavLink>
        </li>
        <li>
          <NavLink to="/MONITORING">MONITORING</NavLink>
        </li>
        <li>
          <NavLink to="/NACKRÜCKVERFAHREN">NACKRÜCKVERFAHREN</NavLink>
        </li>
        <li>
          <NavLink to="/KOMMISSION">KOMMISSION</NavLink>
        </li>
        <li>
          <NavLink to="/LOGOUT">LOGOUT</NavLink>
        </li>
      </ul>
    </nav>
  );
};
