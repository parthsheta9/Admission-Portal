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

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user } = useAuth();

  if (!user?.id || !user?.role) {
    return <Navigate to="/login" replace />;
  }

  // Ensure case-insensitive role checking
  if (user.role.toLowerCase() !== allowedRole.toLowerCase()) {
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
                  user.role.toLowerCase() === "faculty" ? "/faculty" : "/user"
                }
              />
            ) : (
              <LoginPage />
            )
          }
        />
        <Route path="/Create-an-account" element={<CreateAccount />} />
        <Route path="/Forgot-Password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Protected Routes */}
        <Route
          path="/user/*"
          element={
            <ProtectedRoute allowedRole="Applicant">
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
            <ProtectedRoute allowedRole="Faculty">
              <StudiengangVerwaltungDataProvider>
                <AdminPages />
              </StudiengangVerwaltungDataProvider>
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
                  user.role.toLowerCase() === "faculty" ? "/faculty" : "/user"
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
            <Navigate
              to={
                user
                  ? user.role.toLowerCase() === "faculty"
                    ? "/faculty"
                    : "/user"
                  : "/login"
              }
              replace
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
