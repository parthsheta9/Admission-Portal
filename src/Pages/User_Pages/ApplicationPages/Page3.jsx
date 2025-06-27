import React, { useEffect, useState, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getUploadDocsData,
  uploadDocuments,
} from "../../../Apis/User_Apis/Course_Apis";
import NavBarUserPages from "../NavBarUserPages/NavBarUserPages";
import { useTranslation } from "react-i18next";
import HeaderPage from "../Courses/CommonComponents/HeaderPage";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import { useApplicationForm } from "../../../contexts/ApplicationFormContext";
import { useToastError } from "../../../contexts/ToastErrorContext";
// Import child component
import DocumentUploadItem from "./DocumentUploadItem";
import Modal from "react-modal";
import { motion, AnimatePresence } from "framer-motion";

const ApplicationPage3 = () => {
  const queryClient = useQueryClient();
  const { t, i18n } = useTranslation();
  const [documents, setDocuments] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState({});
  const [getCallDocs, setGetCallDocs] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { applicationId, translatedCourseName } = useApplicationForm();
  const { showToastSuccess, showToastError } = useToastError();
  const application_id = applicationId;
  const [previewUrl, setPreviewUrl] = useState(null);

  // Fetch data
  const {
    data: uploadDocsDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["uploadDocsData", application_id],
    queryFn: () => getUploadDocsData(application_id),
    enabled: Boolean(application_id),
  });

  // Process document data
  useEffect(() => {
    if (uploadDocsDataResponse?.data) {
      const {
        application_documents = {},
        language_documents = {},
        study_degree_documents = {},
        double_degree_documents = {},
      } = uploadDocsDataResponse.data;

      const applicationSettings = application_documents.settings || [];
      const languageSettings = language_documents.settings || [];
      const studyDegreeSettings = study_degree_documents.settings || [];
      const doubleDegreeSettings = double_degree_documents.settings || [];

      const allDocuments = [
        ...applicationSettings,
        ...languageSettings,
        ...studyDegreeSettings,
        ...doubleDegreeSettings,
      ]
        .filter((doc) => doc)
        .map((doc) => ({
          id: doc.id,
          relevant_document_id: doc.id,
          label: i18n.language === "de" ? doc.name_de : doc.name_en,
          description:
            i18n.language === "de" ? doc.description_de : doc.description_en,
          alreadyUploaded: Boolean(
            uploadDocsDataResponse.data?.[doc.document_id]?.existing
          ),
          askExisting: doc.ask_existing || false,
          existing:
            uploadDocsDataResponse.data?.[doc.document_id]?.existing || false,
        }));

      setDocuments(allDocuments);
      const filteredAppDocs = application_documents.data?.filter(Boolean) || [];
      console.log("📄 Documents uploaded from backend:", filteredAppDocs);
      setGetCallDocs(
        uploadDocsDataResponse.data.application_documents.data.filter(
          (doc) => doc !== null
        )
      );
    }
  }, [uploadDocsDataResponse?.data, i18n.language]);

  // Handle dropped files from child component
  const onDrop = useCallback((acceptedFiles, docId) => {
    setUploadedFiles((prevFiles) => ({
      ...prevFiles,
      [docId]: acceptedFiles[0],
    }));
  }, []);

  // Also keep your existing handleFileChange if you want
  const handleFileChange = (e, docId) => {
    setUploadedFiles((prevFiles) => ({
      ...prevFiles,
      [docId]: e.target.files[0],
    }));
  };

  // Also keep your existing handleCheckboxChange
  const handleCheckboxChange = (e, docId) => {
    setDocuments((prevDocs) =>
      prevDocs.map((doc) =>
        doc.id === docId ? { ...doc, alreadyUploaded: e.target.checked } : doc
      )
    );
  };

  // React Query mutation
  const uploadMutation = useMutation({
    mutationFn: uploadDocuments,
    onSuccess: () => {
      showToastSuccess(t("DOC_UPLOAD_SUCCESS"));
      queryClient.invalidateQueries(["uploadDocsData", application_id]);
    },
    onError: () => {
      showToastError(t("FAILED_DOC_UPLOAD"));
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1) Prepare FormData
    const formData = new FormData();

    // 2) Build a combined documentData object
    const documentData = {};

    // 2a) First, include all existing docs from the backend
    getCallDocs.forEach((doc) => {
      // `doc` shape assumed: { document_id, title, uploaded_at, ... }
      documentData[doc.document_id] = {
        relevant_document_id: doc.document_id,
        title: doc.title,
        existing: true,
        uploaded_at: doc.uploaded_at, // or doc.uploaded_at from backend
      };
    });

    // 2b) Then, merge in any newly selected files (overwriting if same id)
    Object.entries(uploadedFiles).forEach(([docId, file]) => {
      // append the new File to FormData
      formData.append(docId, file);

      documentData[docId] = {
        relevant_document_id: documents.find((d) => d.id === docId)
          .relevant_document_id,
        title: file.name,
        existing: false,
        uploaded_at: new Date().toISOString(),
      };
    });

    // 3) Append your JSON payload
    formData.append(
      "data",
      JSON.stringify({
        id: application_id,
        documents: documentData,
      })
    );

    // 🔍 (Optional) inspect what you’re sending
    console.log("📤 FormData entries:");
    for (let [key, val] of formData.entries()) {
      console.log(key, key === "data" ? JSON.parse(val) : val.name || val);
    }

    // 4) Fire the mutation
    setIsSubmitting(true);
    try {
      await uploadMutation.mutateAsync(formData);
      showToastSuccess(t("DOC_UPLOAD_SUCCESS"));
      queryClient.invalidateQueries(["uploadDocsData", application_id]);
    } catch (err) {
      console.error("❌ Upload failed:", err);
      showToastError(err.message || t("FAILED_DOC_UPLOAD"));
    } finally {
      setIsSubmitting(false);
    }
  };

  // UI
  if (isLoading) {
    return <LoadingAnimation />;
  }
  if (isError) {
    return <p>There is an Error</p>;
  }

  const headerText = `${t("COURSE_HEADER")} ${translatedCourseName}`;

  return (
    <div>
      <NavBarUserPages
        editProfile="/user/edit-profile"
        Nav1="/user/course/App_page1/"
        Nav2="/user/course/App_page2/"
        AddressCard=""
        MortarBoard=""
        University=""
        Folder="#8AB8CF"
      />
      <HeaderPage headerText={headerText} />
      <div className="module-container">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "80px",
            lineHeight: "1.9em",
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "30px" }}>{t("UPLOAD_DOC_DES_1")}</p>
          <p style={{ fontSize: "30px" }}>{t("UPLOAD_DOC_DES_2")}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
              marginTop: "40px",
            }}
          >
            {documents.map((doc) => (
              <div
                key={doc.id}
                style={{
                  marginBottom: "20px",
                  width: "1200px",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <DocumentUploadItem
                  key={doc.id}
                  doc={doc}
                  onDropFile={onDrop}
                  handleFileChange={handleFileChange}
                  handleCheckboxChange={handleCheckboxChange}
                  uploadedFiles={uploadedFiles}
                  t={t}
                />

                {(() => {
                  const matchedDoc = getCallDocs.find(
                    (uploadedDoc) => uploadedDoc.document_id === doc.id
                  );

                  const alreadyUploadedTitle = matchedDoc?.title;
                  const newUpload = uploadedFiles[doc.id];

                  if (!alreadyUploadedTitle && !newUpload) return null;
                  const BASE_URL =
                    "https://masterbewerberportal.wiwi.uni-goettingen.de/media";
                  const fileName = alreadyUploadedTitle || newUpload.name;
                  const fileUrl =
                    alreadyUploadedTitle && matchedDoc?.file
                      ? `${BASE_URL}/${matchedDoc.file}`
                      : newUpload
                      ? URL.createObjectURL(newUpload)
                      : null;

                  return (
                    <div
                      style={{
                        marginTop: "10px",
                        padding: "10px",
                        height: "80px",
                        backgroundColor: "#f5f5f5",
                        borderRadius: "5px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "20px",
                      }}
                    >
                      <span style={{ fontWeight: "bold" }}>
                        Uploaded: {fileName}
                      </span>

                      <button
                        type="button"
                        onClick={() => setPreviewUrl(fileUrl, "_blank")}
                        style={{
                          padding: "5px 10px",
                          width: "120px",
                          fontSize: "22px",
                          height: "50px",
                          margin: "0px 30px",
                          cursor: "pointer",
                          backgroundColor: "#337ab7",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                        }}
                      >
                        Preview
                      </button>

                      {newUpload && (
                        <button
                          type="button"
                          onClick={() => {
                            URL.revokeObjectURL(fileUrl); // cleanup
                            setUploadedFiles((prev) => {
                              const copy = { ...prev };
                              delete copy[doc.id];
                              return copy;
                            });
                          }}
                          title="Remove uploaded file"
                          style={{
                            fontSize: "20px",
                            fontWeight: "bold",
                            backgroundColor: "#dc3545",
                            color: "white",
                            border: "none",
                            borderRadius: "50%",
                            width: "35px",
                            height: "35px",
                            cursor: "pointer",
                          }}
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  );
                })()}
              </div>
            ))}

            {/* The rest of your UI (buttons, etc.) exactly as before */}
            <div className="center-button" style={{ maxWidth: "1350px" }}>
              <button
                type="submit"
                className="continue-btn"
                style={{ width: "250px" }}
              >
                {t("DOC_UPLOAD")}
              </button>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <button
                type="button"
                className="continue-btn"
                style={{
                  width: "260px",
                  backgroundColor: "#198754",
                  marginLeft: "0px",
                  marginTop: "40px",
                  fontSize: "22px",
                }}
              >
                {t("SUBMIT_APPLICATION")}
              </button>
            </div>
          </div>
        </form>
      </div>
      <AnimatePresence>
        {previewUrl && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0, y: "-50%" }}
            animate={{ opacity: 1, y: "0%" }}
            exit={{ opacity: 0, y: "-50%" }}
            transition={{ duration: 0.3 }}
            style={{
              position: "fixed",
              top: "0",
              left: "0",
              width: "100vw",
              height: "100vh",
              backgroundColor: "rgba(0, 0, 0, 0.6)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: "1000",
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                backgroundColor: "white",
                padding: "20px",
                borderRadius: "10px",
                width: "80%",
                height: "80%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <button
                onClick={() => setPreviewUrl(null)}
                style={{
                  position: "absolute",
                  top: "15px",
                  right: "15px",
                  cursor: "pointer",
                  backgroundColor: "transparent",
                  border: "none",
                  fontSize: "20px",
                  fontWeight: "bold",
                }}
              >
                ❌
              </button>
              <iframe
                src={previewUrl}
                width="100%"
                height="100%"
                title="Document Preview"
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ApplicationPage3;
