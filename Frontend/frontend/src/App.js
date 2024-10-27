import React from "react";

import "./App.css";

import UserPages from "./Pages/User_Pages/UserPages";
import Logo from "./components/Logo/Logo";
import { Navbar } from "./Pages/Admin_Pages/NavBar/NavBar";
import Admin_Pages from "./Pages/Admin_Pages/Admin_Pages";

function App() {
  return (
    <div>
      <Admin_Pages />
    </div>
  );
}

export default App;
