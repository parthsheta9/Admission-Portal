import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CountryDataProvider } from "./contexts/CountryData";
import { UniversityDataProvider } from "./contexts/UniversityData";
import { IndDepTrainingDataProvider } from "./contexts/IndDepTrainingData";

// Create a QueryClient instance
const queryClient = new QueryClient();

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <CountryDataProvider>
        <UniversityDataProvider>
          <IndDepTrainingDataProvider>
            <App />
          </IndDepTrainingDataProvider>
        </UniversityDataProvider>
      </CountryDataProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

reportWebVitals();
