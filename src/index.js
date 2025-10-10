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
import ErrorBoundary from "./contexts/ErrorBoundary";

// Create a QueryClient instance
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      //  query‐level defaults (e.g. staleTime, retry, etc)
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
      useErrorBoundary: false,
    },
    mutations: {
      //  mutation‐level defaults (e.g. throwOnError, retry, etc)
      throwOnError: true,
      useErrorBoundary: false,
      retry: 3,
    },
  },
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <QueryClientProvider client={queryClient}>
    <BrowserRouter basename="/app">
      <ErrorBoundary>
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
      </ErrorBoundary>
    </BrowserRouter>
  </QueryClientProvider>
);

reportWebVitals();
