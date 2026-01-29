import React, { createContext, useContext, useCallback, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import { useLocation } from "react-router-dom"; //
import "react-toastify/dist/ReactToastify.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExclamationCircle } from "@fortawesome/free-solid-svg-icons";

const ToastErrorContext = createContext();

export const ToastErrorProvider = ({ children }) => {
  const location = useLocation();
  useEffect(() => {
    toast.dismiss("error-toast"); 
    if (toast.clearWaitingQueue) toast.clearWaitingQueue(); 
  }, [location.key]); 

  const showToastError = (message) => {
    toast.dismiss("error-toast");
    toast(
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <FontAwesomeIcon icon={faExclamationCircle} size="lg" color="white" />
        <span>{message}</span>
      </div>,
      {
        toastId: "error-toast",
        position: "top-right",
        autoClose: false,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        style: {
          backgroundColor: "red",
          color: "white",
          fontWeight: "bold",
          fontSize: "20px",
          padding: "20px",
          width: "500px",
          height: "100%",
          textAlign: "center",
          borderRadius: "10px",
          "--toastify-icon-color-error": "white",
        },
        closeButton: ({ closeToast }) => (
          <button
            onClick={() => {
              closeToast();
            }}
            style={{
              fontSize: "24px",
              fontWeight: "bold",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "white",
              position: "absolute",
              top: "10px",
              right: "15px",
            }}
          >
            ✖
          </button>
        ),
      }
    );
  };

  const showToastSuccess = (message) => {
    toast(
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <i
          className="fas fa-check-circle"
          style={{ color: "white", fontSize: "24px" }}
        ></i>
        <span>{message}</span>
      </div>,
      {
        position: "top-right",
        toastId: "success-toast",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        style: {
          backgroundColor: "green",
          color: "white",
          fontWeight: "bold",
          fontSize: "20px",
          padding: "20px",
          width: "500px",
          height: "100%",
          textAlign: "center",
          borderRadius: "10px",
        },
        progressStyle: { background: "white" }, // ✅ Set progress bar to white
        closeButton: ({ closeToast }) => (
          <button
            onClick={closeToast}
            style={{
              fontSize: "24px",
              fontWeight: "bold",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "white",
              position: "absolute",
              top: "10px",
              right: "15px",
            }}
          >
            ✖
          </button>
        ),
      }
    );
  };

  return (
    <ToastErrorContext.Provider value={{ showToastError, showToastSuccess }}>
      {children}
      <ToastContainer iconClassName="custom-toast-icon" />
    </ToastErrorContext.Provider>
  );
};

// Custom Hook to use Toast
export const useToastError = () => useContext(ToastErrorContext);
