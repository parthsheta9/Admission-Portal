import React, { useEffect, useState, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getUploadDocsData,
  uploadDocuments,
  deleteApplicationDocument,
  editApplication,
} from "../../../Apis/User_Apis/Course_Apis";
import NavBarUserPages from "../NavBarUserPages/NavBarUserPages";
import { useTranslation } from "react-i18next";
import HeaderPage from "../Courses/CommonComponents/HeaderPage";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import { useApplicationForm } from "../../../contexts/ApplicationFormContext";
import { useToastError } from "../../../contexts/ToastErrorContext";
import DocumentUploadItem from "./DocumentUploadItem";
import Modal from "react-modal";
import { v4 as uuidv4 } from "uuid";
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

  const applicationStatus = uploadDocsDataResponse?.data?.application_status;
  // Process document data
  useEffect(() => {
    if (uploadDocsDataResponse?.data) {
      console.log("uploadDocsDataResponse", uploadDocsDataResponse);
      const {
        application_documents = {},
        language_documents = {},
        study_degree_documents = {},
        double_degree_documents = {},
      } = uploadDocsDataResponse.data;

      const applicationSettings = application_documents.settings || [];
      const existingAppDocs = application_documents.data?.filter(Boolean) || [];
      const existingLangDocs = language_documents.data?.filter(Boolean) || [];
      const existingStudyDocs = Object.values(study_degree_documents).flatMap((prog) => prog.data?.filter(Boolean) || []);
      const existingDoubleDocs = double_degree_documents.data?.filter(Boolean) || [];
      const buildMap = (arr) => arr.reduce((acc, d) => ({ ...acc, [d.document_id]: d.existing }), {});
      const existingMap = {
        ...buildMap(existingAppDocs),
        ...buildMap(existingLangDocs),
        ...buildMap(existingStudyDocs),
        ...buildMap(existingDoubleDocs),
      };
      const languageSettings = language_documents.settings || [];
      const studyDegreeSettings = Object.values(study_degree_documents).flatMap((prog) => prog.settings || []);
      const doubleDegreeSettings = double_degree_documents.settings || [];

      const allMandatorySatisfied = documents
        .filter((doc) => doc.mandatory)
        .every(
          (doc) =>
            // either they’ve uploaded a new file…
            Boolean(uploadedFiles[doc.id]) ||
            // …or it was already present on the server
            Boolean(
              getCallDocs.find((d) => d.document_id === doc.id && d.existing)
            )
        );
      console.log("allMandatorySatisfied", allMandatorySatisfied);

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
          askExisting: doc.ask_existing || false,
          mandatory: doc.mandatory || false,
          existing: existingMap[doc.id] || false,
        }));
      console.log("allDocuments", allDocuments);
      setDocuments(allDocuments);
      const filteredAppDocs = application_documents.data?.filter(Boolean) || [];
      console.log("📄 Documents uploaded from backend:", filteredAppDocs);
      setGetCallDocs([
        ...existingAppDocs,
        ...existingLangDocs,
        ...existingStudyDocs,
        ...existingDoubleDocs,
      ]);
    }
  }, [uploadDocsDataResponse?.data, i18n.language]);

  // Handle dropped files from child component
  const onDrop = useCallback((acceptedFiles, docId) => {
    setUploadedFiles((prevFiles) => ({
      ...prevFiles,
      [docId]: acceptedFiles[0],
    }));
  }, []);

  const handleRemove = async (docId) => {
    const serverDoc = getCallDocs.find((d) => d.document_id === docId);

    if (serverDoc) {
      await deleteMutation.mutateAsync({ id: serverDoc.id });
      console.log(docId);
    } else {
      setUploadedFiles((prev) => {
        const copy = { ...prev };
        delete copy[docId];
        return copy;
      });

      setDocuments((docs) =>
        docs.map((doc) =>
          doc.id === docId ? { ...doc, existing: false } : doc
        )
      );
    }
  };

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
        doc.id === docId
          ? { ...doc, existing: e.target.checked } // Update `existing` status based on checkbox state
          : doc
      )
    );
    const checked = e.target.checked;
    const serverDoc = getCallDocs.find((d) => d.document_id === docId);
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

  const deleteMutation = useMutation({
    mutationFn: deleteApplicationDocument,
    onSuccess: (_, variables) => {
      showToastSuccess(t("DOC_DELETE_SUCCESS"));
      // remove from getCallDocs
      setGetCallDocs((prev) => prev.filter((d) => d.id !== variables.id));
    },
    onError: (err) => showToastError(err.message || t("FAILED_DOC_DELETE")),
  });

  //  Edit‐application mutation
  const editMutation = useMutation({
    mutationFn: editApplication,
    onSuccess: () => {
      showToastSuccess(t("APPLICATION_SUBMIT_SUCCESS"));

      queryClient.invalidateQueries(["uploadDocsData", application_id]);
    },
    onError: (err) => {
      showToastError(err.message || t("FAILED_APPLICATION_SUBMIT"));
    },
  });

  const canSubmit = documents
    .filter((doc) => doc.mandatory)
    .every((doc) => Boolean(uploadedFiles[doc.id]) || Boolean(doc.existing));

  const handleSubmitApplication = async () => {
    if (!canSubmit) {
      return showToastError(t("PLEASE_UPLOAD_MANDATORY_DOCS"));
    }
    setIsSubmitting(true);
    try {
      const id = localStorage.getItem("course_id");
      const applicant_id = localStorage.getItem("applicant_id");
      const application_form_id = localStorage.getItem("application_form_id");
      console.log("id", id);
      console.log("applicant_id", applicant_id);
      console.log("application_form_id", application_form_id);

      await editMutation.mutateAsync({
        id,
        applicant_id,
        application_form_id,
        status: "Submitted",
      });
    } catch (err) {
      console.error("Error Submiiting the final application data", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      const documentsData = {}; // what goes into "data.documents"

      documents.forEach((doc) => {
        const file = uploadedFiles[doc.id];

        if (file) {
          // File present → create a fresh key for this file
          const uploadId = uuidv4();
          formData.append(uploadId, file, file.name);
          documentsData[uploadId] = {
            relevant_document_id: doc.id,
            title: file.name, // user chosen file name
            existing: !!doc.existing, // checkbox value
            uploaded_at: new Date().toISOString(),
          };
        } else {
          // No file → still tell backend the checkbox state (true OR false)
          // and keep title as "" as per your requirement
          documentsData[doc.id] = {
            relevant_document_id: doc.id,
            title: "",
            existing: !!doc.existing,
            uploaded_at: new Date().toISOString(),
          };
        }
      });

      formData.append(
        "data",
        JSON.stringify({ id: application_id, documents: documentsData })
      );

      // Debug
      const debug = JSON.parse(formData.get("data"));
      console.log("docs keys:", Object.keys(debug.documents));
      console.log("data:", debug);

      await uploadMutation.mutateAsync(formData);
      queryClient.invalidateQueries(["uploadDocsData", application_id]);
    } catch (err) {
      console.error("❌ Upload failed:", err);
      showToastError(err.message || t("FAILED_DOC_UPLOAD"));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <LoadingAnimation />;
  }
  if (isError) {
    return <p>There is an Error</p>;
  }

  const headerText = `${t("COURSE_HEADER")} ${translatedCourseName}`;

  return (
    <div>
      <NavBarUserPages applicationStatus={applicationStatus} page="3"/>
      <HeaderPage headerText={headerText} homeButton={true} hideLogout={false}></HeaderPage>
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
          <p style={{ fontSize: "30px" }} dangerouslySetInnerHTML={{ __html: t("UPLOAD_DOC_DES_1")}}></p>
          <p style={{ fontSize: "30px" }} dangerouslySetInnerHTML={{ __html: t("UPLOAD_DOC_DES_2")}}></p>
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
            <div
              style={{
                display: "flex",
                justifyContent: "left",
                width: "1200px",
              }}
            >
              <span
                style={{
                  color: "red",
                  fontSize: "30px",
                  margin: "50px 0px 50px 0px",
                }}
              >
                * {t("MANDTORY_FIELD")}
              </span>
            </div>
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
                  mandatory={doc.mandatory}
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
                        onClick={() => setPreviewUrl(fileUrl)}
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

                      <button
                        type="button"
                        onClick={() => handleRemove(doc.id)}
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
                    </div>
                  );
                })()}
              </div>
            ))}
            <div className="center-button" style={{ maxWidth: "1350px" }}>
              <button
                type="submit"
                className="continue-btn"
                style={{ width: "250px" }}
              >
                {t("DOC_UPLOAD")}
              </button>
            </div>
          </div>
        </form>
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
            onClick={handleSubmitApplication}
            disabled={isSubmitting || editMutation.isLoading}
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
