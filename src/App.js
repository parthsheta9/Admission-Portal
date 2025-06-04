import React from "react";
import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import UserPages from "./Pages/User_Pages/UserPages";
import AdminPages from "./Pages/Admin_Pages/Admin_Pages";
import LoginPage from "./Pages/Login/LoginPage";
import CreateAccount from "./Pages/Login/CreateAccount";
import ForgotPassword from "./Pages/Login/ForgotPassword";
import Logo from "./components/Logo/Logo";
import { StudiengangVerwaltungDataProvider } from "./contexts/StudiengangVerwaltungContext";
import ResetPassword from "./Pages/Login/ResetPassword";
import { ApplicationProvider } from "./contexts/ApplicationFormContext";
import LatinInputValidator from "./Pages/User_Pages/Courses/CommonComponents/LatinInputValidator";
import InputDisabler from "./Pages/User_Pages/Courses/CommonComponents/InputDisabler";
import BEWERBUNGSVERWALTUNG from "./Pages/Admin_Pages/Bewerbungsverwaltung/BEWERBUNGSVERWALTUNG";
import HeaderPage from "./Pages/User_Pages/Courses/CommonComponents/HeaderPage";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  console.log(user);

  if (!user?.id || !user?.role) {
    return <Navigate to="/login" replace />;
  }

  // Superuser has access to everything
  if (user.role.toLowerCase() === "superuser") {
    return React.cloneElement(children, { userId: user.id });
  }

  // Check if user's role is in the allowed roles array
  if (
    !allowedRoles.some((role) => user.role.toLowerCase() === role.toLowerCase())
  ) {
    return <Navigate to="/login" replace />;
  }

  return React.cloneElement(children, { userId: user.id });
};

function App() {
  const { user } = useAuth();

  return (
    <div>
      <Logo />
      <LatinInputValidator />

      <Routes>
        {/* Login and Authentication Routes */}
        <Route
          path="/login"
          element={
            user ? (
              <Navigate
                to={
                  user.role.toLowerCase() === "faculty"
                    ? "/faculty"
                    : user.role === "Committee"
                    ? "/Bewerbungsverwaltung"
                    : "/user"
                }
              />
            ) : (
              <LoginPage />
            )
          }
        />
        <Route path="/Create-an-account" element={<CreateAccount />} />
        <Route path="/Forgot-Password" element={<ForgotPassword />} />
        <Route path="/reset_password" element={<ResetPassword />} />

        {/* Protected Routes */}
        <Route
          path="/user/*"
          element={
            <ProtectedRoute allowedRoles={["Applicant"]}>
              <ApplicationProvider>
                <InputDisabler isDisabled={false} />
                <UserPages userId={user?.id} />
              </ApplicationProvider>
            </ProtectedRoute>
          }
        />
        <Route
          path="/faculty/*"
          element={
            <ProtectedRoute allowedRoles={["Faculty", "Superuser"]}>
              <StudiengangVerwaltungDataProvider>
                <AdminPages />
              </StudiengangVerwaltungDataProvider>
            </ProtectedRoute>
          }
        />

        <Route
          path="/Bewerbungsverwaltung"
          element={
            <ProtectedRoute allowedRoles={["Committee", "Superuser"]}>
              <ApplicationProvider>
                <div>
                  <HeaderPage hideLanguageSwitch={true} />
                  <BEWERBUNGSVERWALTUNG />
                </div>
              </ApplicationProvider>
            </ProtectedRoute>
          }
        />

        {/* Default Route - Redirect Based on User Role */}
        <Route
          path="/"
          element={
            user ? (
              <Navigate
                to={
                  user.role.toLowerCase() === "faculty"
                    ? "/faculty"
                    : user.role === "Committee"
                    ? "/Bewerbungsverwaltung"
                    : "/user"
                }
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Catch-All Route (Handles Unmatched URLs) */}
        <Route
          path="*"
          element={
            user ? (
              user.role.toLowerCase() === "faculty" ? (
                <Navigate to="/faculty" replace />
              ) : user.role === "Committee" ? (
                <Navigate to="/Bewerbungsverwaltung" replace />
              ) : (
                <Navigate to="/course" replace />
              )
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </div>
  );
}

export default App;
