import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter } from "react-router-dom";
import { CommonFormContextProvider } from "./contexts/CommonFormContext";
import { CourseRegistrationFormContext } from "./contexts/CourseRegistrationFormContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <CommonFormContextProvider>
        <App />
      </CommonFormContextProvider>
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();
