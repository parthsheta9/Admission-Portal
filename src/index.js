import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import "./Utility/i18n_language";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CountryDataProvider } from "./contexts/CountryData";
import { UniversityDataProvider } from "./contexts/UniversityData";
import { IndDepTrainingDataProvider } from "./contexts/IndDepTrainingData";
import { AuthProvider } from "./contexts/AuthContext";
import { ToastErrorProvider } from "./contexts/ToastErrorContext";
import { ApplicationProvider } from "./contexts/ApplicationFormContext";

// Create a QueryClient instance
const queryClient = new QueryClient();

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <ToastErrorProvider>
        <AuthProvider>
          <CountryDataProvider>
            <UniversityDataProvider>
              <IndDepTrainingDataProvider>
                <App />
              </IndDepTrainingDataProvider>
            </UniversityDataProvider>
          </CountryDataProvider>
        </AuthProvider>
      </ToastErrorProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

reportWebVitals();
