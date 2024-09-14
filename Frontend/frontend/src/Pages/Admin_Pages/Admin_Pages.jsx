import React from "react";
import { Link, Routes, Route } from "react-router-dom";
import Logo from "../../components/Logo/Logo";
import STUDIENGANGSVERWALTUNG from "./Studiengangsverwaltung/STUDIENGANGSVERWALTUNG";
import MODULDATENBANK from "./Moduledatenbank/MODULDATENBANK";
import BEWERBUNGSVERWALTUNG from "./Bewerbungsverwaltung/BEWERBUNGSVERWALTUNG";
import AUSWAHLGESPRÄCHE from "./Auswahlgespräche/AUSWAHLGESPRÄCHE";
import DOUBLEDEGREE from "./DoubleDegree/DOUBLEDEGREE";
import MONITORING from "./Monitoring/MONITORING";
import NACKRÜCKVERFAHREN from "./Nackrückverfahren/NACKRÜCKVERFAHREN";
import KOMMISSION from "./Kommission/KOMMISSION";
import LOGOUT from "./Logout/LOGOUT";
import { Navbar } from "./NavBar/NavBar";

const Admin_Pages = () => {
  return (
    <div>
      <Logo />
      <Navbar />
      <Routes>
        <Route path="/" element={<STUDIENGANGSVERWALTUNG />} />
        <Route
          path="/Studiengangsverwaltung"
          element={<STUDIENGANGSVERWALTUNG />}
        />
        <Route path="/Moduledatenbank" element={<MODULDATENBANK />} />
        <Route
          path="/Bewerbungsverwaltung"
          element={<BEWERBUNGSVERWALTUNG />}
        />
        <Route path="/Auswahlgespräche" element={<AUSWAHLGESPRÄCHE />} />
        <Route path="/Double_Degree" element={<DOUBLEDEGREE />} />
        <Route path="/Monitoring" element={<MONITORING />} />
        <Route path="/Nackrückverfahren" element={<NACKRÜCKVERFAHREN />} />
        <Route path="/Kommission" element={<KOMMISSION />} />
        <Route path="/Logout" element={<LOGOUT />} />
      </Routes>
    </div>
  );
};

export default Admin_Pages;
