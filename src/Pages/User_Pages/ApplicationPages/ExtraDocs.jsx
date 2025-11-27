import React, { useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import HeaderPage from "../Courses/CommonComponents/HeaderPage";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import DocumentUploadItem from "./DocumentUploadItem";
import { motion, AnimatePresence } from "framer-motion";

// Dummy Data
const dummyRequestData = {
  courseName: "Master of Science in Data Science",
  requestedDocuments: [
    {
      id: "ADD_DOC_001",
      name_en: "Transcript Translation",
      name_de: "Übersetzung des Transkripts",
      description_en:
        "Please provide a certified translation of your transcript.",
      description_de:
        "Bitte eine beglaubigte Übersetzung Ihres Transkripts vorlegen.",
      mandatory: true,
    },
    {
      id: "ADD_DOC_002",
      name_en: "Passport-Sized Photo",
      name_de: "Biometrisches Passfoto",
      description_en: "A recent passport-sized photo with white background.",
      description_de:
        "Ein aktuelles biometrisches Passfoto mit weißem Hintergrund.",
      mandatory: true,
    },
    {
      id: "ADD_DOC_003",
      name_en: "Motivation Letter Update",
      name_de: "Aktualisiertes Motivationsschreiben",
      description_en:
        "Update your motivation letter to reflect recent achievements.",
      description_de:
        "Aktualisieren Sie Ihr Motivationsschreiben mit neuen Leistungen.",
      mandatory: false,
    },
  ],
};

const AdditionalDocsRequestPage = () => {
  const { t, i18n } = useTranslation();
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);

  // Simulate loading state
  const isLoading = false;

  // Extracted from URL (mocked)
  const urlParams = new URLSearchParams(window.location.search);
  const applicationId = urlParams.get("app_id") || "APP-78901";

  const { courseName, requestedDocuments } = dummyRequestData;

  const documents = requestedDocuments.map((doc) => ({
    id: doc.id,
    relevant_document_id: doc.id,
    label: i18n.language === "de" ? doc.name_de : doc.name_en,
    description:
      i18n.language === "de" ? doc.description_de : doc.description_en,
    mandatory: doc.mandatory,
    askExisting: false, // Not relevant here
    existing: false,
  }));

  const onDrop = useCallback((acceptedFiles, docId) => {
    setUploadedFiles((prev) => ({
      ...prev,
      [docId]: acceptedFiles[0],
    }));
  }, []);

  const handleFileChange = (e, docId) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFiles((prev) => ({
        ...prev,
        [docId]: file,
      }));
    }
  };

  const handleRemove = (docId) => {
    setUploadedFiles((prev) => {
      const updated = { ...prev };
      delete updated[docId];
      return updated;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const missing = documents.filter(
      (doc) => doc.mandatory && !uploadedFiles[doc.id]
    );
    if (missing.length > 0) {
      alert(t("PLEASE_UPLOAD_MANDATORY_DOCS"));
      return;
    }

    setIsSubmitting(true);

    // Simulate upload delay
    setTimeout(() => {
      alert(
        t("ADDITIONAL_DOC_UPLOAD_SUCCESS", "Documents uploaded successfully!")
      );
      setIsSubmitting(false);
    }, 1500);
  };

  const canSubmit = documents
    .filter((doc) => doc.mandatory)
    .every((doc) => uploadedFiles[doc.id]);

  const headerText = `${t("REQUESTED_DOCUMENTS_FOR")} ${courseName}`;

  return (
    <div>
      {/* Header */}
      <HeaderPage headerText={headerText} />

      <div style={{ padding: "20px", maxWidth: "1400px", margin: "0 auto" }}>
        {isLoading ? (
          <LoadingAnimation />
        ) : (
          <>
            <form onSubmit={handleSubmit} style={{ marginTop: "50px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "left",
                  marginLeft: "10px",
                  marginBottom: "30px",
                }}
              >
                <span style={{ color: "red", fontSize: "20px" }}>
                  * {t("MANDATORY_DOCUMENT")}
                </span>
              </div>

              {documents.map((doc) => {
                const file = uploadedFiles[doc.id];
                const fileName = file?.name;
                const fileUrl = file ? URL.createObjectURL(file) : null;

                return (
                  <div
                    key={doc.id}
                    style={{
                      marginBottom: "30px",
                      maxWidth: "1200px",
                      margin: "0 auto",
                      padding: "15px",

                      borderRadius: "8px",
                    }}
                  >
                    {/* Upload Component */}
                    <DocumentUploadItem
                      doc={doc}
                      onDropFile={onDrop}
                      handleFileChange={handleFileChange}
                      handleCheckboxChange={() => {}} // Not used
                      uploadedFiles={uploadedFiles}
                      t={t}
                    />

                    {/* Uploaded File Info */}
                    {file && (
                      <div
                        style={{
                          marginTop: "15px",
                          padding: "12px",
                          backgroundColor: "#e8f5e9",
                          borderRadius: "6px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "15px",
                          border: "1px solid #c8e6c9",
                        }}
                      >
                        <span>
                          <strong>{t("UPLOADED")}:</strong> {fileName}
                        </span>

                        <div style={{ display: "flex", gap: "10px" }}>
                          <button
                            type="button"
                            onClick={() => setPreviewUrl(fileUrl)}
                            style={{
                              padding: "6px 12px",
                              fontSize: "16px",
                              backgroundColor: "#2196F3",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                          >
                            {t("PREVIEW")}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleRemove(doc.id)}
                            style={{
                              padding: "6px 12px",
                              fontSize: "18px",
                              fontWeight: "bold",
                              backgroundColor: "#f44336",
                              color: "white",
                              border: "none",
                              borderRadius: "4px",
                              cursor: "pointer",
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Submit Button */}
              <div style={{ textAlign: "center", marginTop: "50px" }}>
                <button
                  type="submit"
                  //  disabled={isSubmitting || !canSubmit}
                  style={{
                    padding: "12px 30px",
                    fontSize: "20px",
                    //   backgroundColor: canSubmit ? "#1976D2" : "#9E9E9E",
                    backgroundColor: "#5bc0de",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    //    cursor: canSubmit ? "pointer" : "not-allowed",
                    opacity: isSubmitting ? 0.8 : 1,
                    width: "300px",
                  }}
                >
                  {isSubmitting
                    ? t("UPLOADING") + "..."
                    : t("SUBMIT DOCUMENTS")}
                </button>
              </div>
            </form>
          </>
        )}

        {/* Preview Modal */}
        <AnimatePresence>
          {previewUrl && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                backgroundColor: "rgba(0, 0, 0, 0.7)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1000,
              }}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  width: "85%",
                  height: "85%",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={() => {
                    setPreviewUrl(null);
                  }}
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    background: "#d32f2f",
                    color: "white",
                    border: "none",
                    borderRadius: "50%",
                    width: "40px",
                    height: "40px",
                    fontSize: "20px",
                    cursor: "pointer",
                    zIndex: 1100,
                    boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
                  }}
                >
                  ✕
                </button>
                <iframe
                  src={previewUrl}
                  title="Document Preview"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: "none",
                  }}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdditionalDocsRequestPage;
