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
import UserPages from "../User_Pages/UserPages";
import AdminPersonalData from "./Bewerbungsverwaltung/AdminPersonalData";
import WorkRelatedData from "./Bewerbungsverwaltung/WorkRelatedData";
import ModuleCertificate from "./Bewerbungsverwaltung/ModuleCertificate";
import UploadedDocuments from "./Bewerbungsverwaltung/UploadedDocuments";
import ListOfRequirements from "./Bewerbungsverwaltung/ListOfRequirements";
import ModuleRequirements from "./Studiengangsverwaltung/ModuleRequirements";
import DocumentRequirements from "./Studiengangsverwaltung/DocumentRequirements";
import DoubleDegreeRequirements from "./Studiengangsverwaltung/DoubleDegreeRequirements";
import Testing from "./Testing";
import "./Admin_Pages.css";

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

        <Route path="/demo" element={<Testing></Testing>}></Route>
        <Route
          path="Studiengangsverwaltung/module-requirements"
          element={<ModuleRequirements />}
        />
        <Route
          path="Studiengangsverwaltung/document-requirements"
          element={<DocumentRequirements />}
        />
        <Route
          path="Studiengangsverwaltung/double-degree-requirements"
          element={<DoubleDegreeRequirements />}
        />
        <Route path="/Moduledatenbank" element={<MODULDATENBANK />} />
        <Route
          path="/Bewerbungsverwaltung"
          element={<BEWERBUNGSVERWALTUNG />}
        />
        <Route
          path="Bewerbungsverwaltung/admin-personal-data"
          element={<AdminPersonalData />}
        />
        <Route
          path="Bewerbungsverwaltung/work-related-data"
          element={<WorkRelatedData />}
        />
        <Route
          path="Bewerbungsverwaltung/module-certificate"
          element={<ModuleCertificate />}
        />
        <Route
          path="Bewerbungsverwaltung/uploaded-data"
          element={<UploadedDocuments />}
        />
        <Route
          path="Bewerbungsverwaltung/list-of-requirements"
          element={<ListOfRequirements />}
        />
        <Route path="/Auswahlgespräche" element={<AUSWAHLGESPRÄCHE />} />
        <Route path="/Double_Degree" element={<DOUBLEDEGREE />} />
        <Route path="/Monitoring" element={<MONITORING />} />
        <Route path="/Nackrückverfahren" element={<NACKRÜCKVERFAHREN />} />
        <Route path="/Kommission" element={<KOMMISSION />} />
        <Route path="/Logout" element={<LOGOUT />} />
        <Route path="/UserPages" element={<UserPages />} />
      </Routes>
    </div>
  );
};

export default Admin_Pages;
