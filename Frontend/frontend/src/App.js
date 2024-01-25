import { Route, Routes } from "react-router-dom";
import STUDIENGANGSVERWALTUNG from "./Pages/Admin_Pages/Studiengangsverwaltung/STUDIENGANGSVERWALTUNG";
import MODULDATENBANK from "./Pages/Admin_Pages/Bewerbungsverwaltung/BEWERBUNGSVERWALTUNG";
import BEWERBUNGSVERWALTUNG from "./Pages/Admin_Pages/Bewerbungsverwaltung/BEWERBUNGSVERWALTUNG";
import AUSWAHLGESPRÄCHE from "./Pages/Admin_Pages/Auswahlgespräche/AUSWAHLGESPRÄCHE";
import DOUBLEDEGREE from "./Pages/Admin_Pages/DoubleDegree/DOUBLEDEGREE";
import MONITORING from "./Pages/Admin_Pages/Monitoring/MONITORING";
import NACKRÜCKVERFAHREN from "./Pages/Admin_Pages/Nackrückverfahren/NACKRÜCKVERFAHREN";
import KOMMISSION from "./Pages/Admin_Pages/Kommission/KOMMISSION";
import LOGOUT from "./Pages/Admin_Pages/Logout/LOGOUT";
import { Navbar } from "./components/NavBar/NavBar";
import AdmissionForm from "./components/AdmissionForm/AdmissionForm";
import ProfileBearbeiten from "./Pages/User_Pages/ProfileBearbeiten/ProfileBearbeiten";
import FormProvider from "./contexts/ProfileBearbeitenContext";
import RegForm from "./Pages/User_Pages/CourseRegistrationForm/RegForm";
import Module1 from "./Pages/User_Pages/CourseRegistrationForm/Module1";
import Module8 from "./Pages/User_Pages/CourseRegistrationForm/Module8";
import Form from "./Pages/User_Pages/CourseRegistrationForm/Form";

import Module from "./Pages/User_Pages/CourseRegistrationForm/Module";

function App() {
  return (
    <div>
      <ProfileBearbeiten />

      {/*<Navbar />
   <Module/>
             <ProfileBearbeiten />
      <Routes>
        <Route path="/about" element={<STUDIENGANGSVERWALTUNG />} />
        <Route path="/services" element={<MODULDATENBANK />} />
        <Route path="/contact" element={<BEWERBUNGSVERWALTUNG />} />
        <Route path="/about" element={<AUSWAHLGESPRÄCHE />} />
        <Route path="/services" element={<DOUBLEDEGREE />} />
        <Route path="/contact" element={<MONITORING />} />
        <Route path="/about" element={<NACKRÜCKVERFAHREN />} />
        <Route path="/services" element={<KOMMISSION />} />
        <Route path="/contact" element={<LOGOUT />} />
  </Routes>*/}
    </div>
  );
}

export default App;
