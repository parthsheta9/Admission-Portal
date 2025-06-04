import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./NavBar.css";
import HeaderPage from "../../User_Pages/Courses/CommonComponents/HeaderPage";
import { useNavigate } from "react-router-dom";
import { useLogout } from "../../../Hooks/useAuth";
import { toast, ToastContainer } from "react-toastify";
import { useAuth } from "../../../contexts/AuthContext";

export const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate("/home");
  };

  const { logout: authLogout } = useAuth();

  const logoutMutation = useLogout();

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();

      // Clear auth context
      authLogout();

      // Navigate to login
      navigate("/login");

      toast.success("Logged out successfully!", {
        position: "top-right",
        style: { backgroundColor: "#56baed", color: "white" },
      });
    } catch (error) {
      console.error("Logout Error:", error);
      toast.error("Failed to logout. Please try again.", {
        position: "top-right",
        style: { backgroundColor: "red", color: "white" },
      });
    }
  };

  const getHeaderContent = () => {
    if (location.pathname === "/Bewerbungsverwaltung/admin-personal-data") {
      return {
        headerText:
          "Processing of Firstname Lastnames’ application data for the Master’s program in Finance, Accounting and Taxation at",
        centerElements: [],
      };
    } else if (location.pathname === "/Moduledatenbank/work-related-data") {
      return {
        headerText: "This is the Work-related Data page",
        centerElements: [],
      };
    } else if (location.pathname === "/Moduledatenbank/module-certificate") {
      return {
        headerText: "This is the Module Certificate page",
        centerElements: [],
      };
    } else {
      return {
        headerText: null,
        centerElements: [
          <Link
            to="/Studiengangsverwaltung"
            className="nav-element"
            key="studiengangsverwaltung"
          >
            <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
              Studiengangsverwaltung
            </p>
          </Link>,
          <Link
            to="/faculty/Moduledatenbank"
            className="nav-element"
            key="moduledatenbank"
          >
            <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
              Moduledatenbank
            </p>
          </Link>,
          <Link
            to="/faculty/Bewerbungsverwaltung"
            className="nav-element"
            key="bewerbungsverwaltung"
          >
            <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
              Bewerbungsverwaltung
            </p>
          </Link>,
          <Link
            to="/faculty/Auswahlgespräche"
            className="nav-element"
            key="auswahlgespräche"
          >
            <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
              Auswahlgespräche
            </p>
          </Link>,
          <Link
            to="/faculty/Double_Degree"
            className="nav-element"
            key="double_degree"
          >
            <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
              Double Degree
            </p>
          </Link>,
          <Link
            to="/faculty/Monitoring"
            className="nav-element"
            key="monitoring"
          >
            <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
              Monitoring
            </p>
          </Link>,
          <Link
            to="/faculty/Nackrückverfahren"
            className="nav-element"
            key="nackrückverfahren"
          >
            <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
              Nackrückverfahren
            </p>
          </Link>,
          <Link
            to="/faculty/Kommission"
            className="nav-element"
            key="kommission"
          >
            <p style={{ textTransform: "uppercase", fontWeight: "bold" }}>
              Kommission
            </p>
          </Link>,
          <Link to="/" className="nav-element" key="logout">
            <p
              onClick={handleLogout}
              style={{ textTransform: "uppercase", fontWeight: "bold" }}
            >
              Logout
            </p>
          </Link>,
        ],
      };
    }
  };

  const { headerText, centerElements } = getHeaderContent();

  return (
    <div>
      <HeaderPage
        headerText={headerText}
        centerElements={centerElements}
        hideLanguageSwitch={true}
        hideLogout={true}
      />
      <ToastContainer />
    </div>
  );
};

export default Navbar;
