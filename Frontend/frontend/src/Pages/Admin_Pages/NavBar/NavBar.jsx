import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";
import { NavLink } from "react-router-dom";
import HeaderPage from "../../User_Pages/Courses/CommonComponents/HeaderPage";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const elements = [
    <Link to="/Studiengangsverwaltung" className="nav-element">
      <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
        Studiengangsverwaltung
      </p>
    </Link>,
    <Link to="/Moduledatenbank" className="nav-element">
      <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
        Moduledatenbank
      </p>
    </Link>,
    <Link to="/Bewerbungsverwaltung" className="nav-element">
      <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
        Bewerbungsverwaltung
      </p>
    </Link>,
    <Link to="/Auswahlgespräche" className="nav-element">
      <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
        Auswahlgespräche
      </p>
    </Link>,
    <Link to="/Double_Degree" className="nav-element">
      <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
        Double Degree
      </p>
    </Link>,
    <Link to="/Monitoring" className="nav-element">
      <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
        Monitoring
      </p>
    </Link>,
    <Link to="/Nackrückverfahren" className="nav-element">
      <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
        Nackrückverfahren
      </p>
    </Link>,
    <Link to="/Kommission" className="nav-element">
      <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
        Kommission
      </p>
    </Link>,
    <Link to="/Logout" className="nav-element">
      <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>Logout</p>
    </Link>,
  ];

  return (
    <div>
      <HeaderPage centerElements={elements} />
      {/*   <nav>
        <div className="menu" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <ul className={menuOpen ? "open" : ""}>
          <li>
            <NavLink to="/STUDIENGANGSVERWALTUNG">
              STUDIENGANGSVERWALTUNG
            </NavLink>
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
      </nav>*/}
    </div>
  );
};
