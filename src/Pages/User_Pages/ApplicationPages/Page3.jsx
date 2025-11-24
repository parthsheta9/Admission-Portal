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
import { useNavigate } from "react-router-dom";
import InputDisabler from "../Courses/CommonComponents/InputDisabler";
import DocumentUploadItem from "./DocumentUploadItem";
import { v4 as uuidv4 } from "uuid";
import { motion, AnimatePresence } from "framer-motion";
import "./Page.css";

const ApplicationPage3 = () => {
  const queryClient = useQueryClient();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  // 1. Updated State Structure: Removed language, added other
  const [documents, setDocuments] = useState({
    application: [],
    studyDegree: [],
    doubleDegree: [],
    other: [],
  });

  const [uploadedFiles, setUploadedFiles] = useState({});
  const [getCallDocs, setGetCallDocs] = useState([]);
  const [missingDocs, setMissingDocs] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const { applicationId, translatedCourseName } = useApplicationForm();
  const { showToastSuccess, showToastError } = useToastError();
  const application_id = applicationId;
  const [previewUrl, setPreviewUrl] = useState(null);

  // 2. Updated Flatten Logic
  const flattenDocuments = (grouped) => [
    ...(grouped.application || []),
    ...(grouped.studyDegree || []),
    ...(grouped.other || []), // Added other
    ...grouped.doubleDegree.flatMap((university) => university.docs || []),
  ];

  // 3. Updated Open Sections State
  const [openSections, setOpenSections] = useState({
    application: true,
    studyDegree: true,
    doubleDegree: true,
    other: true, // Added other
  });

  const toggleSection = (key) =>
    setOpenSections((s) => ({ ...s, [key]: !s[key] }));

  const {
    data: uploadDocsDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["uploadDocsData", application_id],
    queryFn: () => getUploadDocsData(application_id),
    enabled: Boolean(application_id),
  });

  const isLocked = !(uploadDocsDataResponse?.data?.application_status === "Missing Documents");
  console.log(isLocked);
  const applicationStatus = uploadDocsDataResponse?.data?.application_status;

  useEffect(() => {
    if (!uploadDocsDataResponse?.data) return;
    console.log(uploadDocsDataResponse, "uploadDocsDataResponse");

    // 4. Updated Destructuring from API response
    const {
      application_documents = {},
      // language_documents removed
      study_degree_documents = {},
      double_degree_documents = {},
      other_documents = {}, // Added other_documents
    } = uploadDocsDataResponse.data;

    // Filter out null values properly
    const existingAppDocs = (application_documents.data || []).filter(Boolean);
    // existingLangDocs removed
    const existingOtherDocs = (other_documents.data || []).filter(Boolean); // Added existingOtherDocs

    const existingStudyDocs = Object.values(study_degree_documents || {})
      .flatMap((prog) => prog.data || [])
      .filter(Boolean);
    const existingDoubleDocs = Object.values(double_degree_documents || {})
      .flatMap((university) => university.data || [])
      .filter(Boolean);

    // Map of { [document_id]: existing }
    const buildMap = (arr) =>
      (arr || [])
        .filter(Boolean)
        .reduce((acc, d) => ({ ...acc, [d.document_id]: d.existing }), {});

    const existingMap = {
      ...buildMap(existingAppDocs),
      ...buildMap(existingOtherDocs), // Added
      ...buildMap(existingStudyDocs),
      ...buildMap(existingDoubleDocs),
    };

    const buildDocs = (settings = [], existingDocs = []) =>
      (settings || []).filter(Boolean).map((doc) => {
        const matched = (existingDocs || [])
          .filter(Boolean)
          .find((d) => d && d.document_id === doc.id);

        return {
          id: doc.id,
          relevant_document_id: doc.id,
          label: i18n.language === "de" ? doc.name_de : doc.name_en,
          description:
            i18n.language === "de" ? doc.description_de : doc.description_en,
          askExisting: doc.ask_existing || false,
          mandatory: doc.mandatory || false,
          existing: matched?.existing ?? existingMap[doc.id] ?? false,
          title: matched?.title || "",
          file: matched?.file || "",
        };
      });

    const applicationSettings = (application_documents.settings || []).filter(
      Boolean
    );

    // New Other Settings
    const otherSettings = (other_documents.settings || []).filter(Boolean);

    const doubleDegreeSettings = Object.keys(double_degree_documents).map(
      (universityName) => {
        const universityDocs = double_degree_documents[universityName];
        const docs = buildDocs(universityDocs.settings, universityDocs.data);
        return { universityName, docs };
      }
    );

    const grouped = {
      application: buildDocs(applicationSettings, existingAppDocs),
      // language removed
      studyDegree: Object.values(study_degree_documents || {}).flatMap((prog) =>
        buildDocs(
          (prog.settings || []).filter(Boolean),
          (prog.data || []).filter(Boolean)
        )
      ),
      doubleDegree: doubleDegreeSettings,
      other: buildDocs(otherSettings, existingOtherDocs), // Added logic
    };

    setDocuments(grouped);
    setGetCallDocs([
      ...existingAppDocs,
      ...existingOtherDocs, // Added
      ...existingStudyDocs,
      ...existingDoubleDocs,
    ]);
  }, [uploadDocsDataResponse?.data, i18n.language]);

  const checkMandatoryDocs = useCallback(() => {
    const mandatoryDocs = flattenDocuments(documents).filter(
      (doc) => doc.mandatory
    );

    const missing = mandatoryDocs.filter((doc) => {
      const hasFile = uploadedFiles[doc.id];
      const hasServerFile = getCallDocs.some(
        (uploadedDoc) => uploadedDoc.document_id === doc.id
      );
      const hasCheckedExisting = doc.existing;
      const isProvided = hasFile || hasServerFile || hasCheckedExisting;
      return !isProvided;
    });

    setMissingDocs(missing);
    return missing.length === 0;
  }, [documents, uploadedFiles, getCallDocs]);

  const handleSubmitApplication = async () => {
    const allMandatoryUploaded = checkMandatoryDocs();
    if (!allMandatoryUploaded) {
      showToastError(t("PLEASE_UPLOAD_MANDATORY_DOCS"));
      return;
    }

    setIsSubmitting(true);

    try {
      const id = localStorage.getItem("applicationId");
      const applicant_id = localStorage.getItem("applicant_id");
      const application_form_id = localStorage.getItem("application_form_id");

      await editApplication({
        id,
        applicant_id,
        application_form_id,
        status: "Submitted",
      });

      showToastSuccess(t("APPLICATION_SUBMITTED"));
    } catch (error) {
      showToastError(t("FAILED_APPLICATION_SUBMIT"));
    } finally {
      setIsSubmitting(false);
      setTimeout(() => navigate("/"), 1500);
    }
  };

  useEffect(() => {
    if (isProcessingFile) {
      setIsProcessingFile(false);
    }
  }, [uploadedFiles]);

  const handleFileUpload = (docId, file) => {
    if (!file) return;
    setIsProcessingFile(true);
    setUploadedFiles((prevFiles) => ({
      ...prevFiles,
      [docId]: file,
    }));
  };

  const [fileLoadProgress, setFileLoadProgress] = useState({});

  const handleFileChange = async (e, docId) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsProcessingFile(true);
    setFileLoadProgress((prev) => ({ ...prev, [docId]: 10 }));

    const fileReader = new FileReader();

    fileReader.onprogress = (event) => {
      if (event.lengthComputable) {
        const percentLoaded = Math.round((event.loaded / event.total) * 100);
        setFileLoadProgress((prev) => ({
          ...prev,
          [docId]: percentLoaded,
        }));
      }
    };

    fileReader.onload = () => {
      setFileLoadProgress((prev) => ({ ...prev, [docId]: 100 }));
      setTimeout(() => {
        setFileLoadProgress((prev) => {
          const newProgress = { ...prev };
          delete newProgress[docId];
          return newProgress;
        });
      }, 1000);
    };

    fileReader.onerror = () => {
      setFileLoadProgress((prev) => {
        const newProgress = { ...prev };
        delete newProgress[docId];
        return newProgress;
      });
    };

    fileReader.readAsArrayBuffer(file);
    setUploadedFiles((prevFiles) => ({ ...prevFiles, [docId]: file }));
  };

  const handleCheckboxChange = (e, docId) => {
    e.preventDefault();
    const checked = e.target.checked;

    setDocuments((prev) => ({
      application: prev.application.map((d) =>
        d.id === docId ? { ...d, existing: checked } : d
      ),
      // Language removed from here
      studyDegree: prev.studyDegree.map((d) =>
        d.id === docId ? { ...d, existing: checked } : d
      ),
      doubleDegree: prev.doubleDegree.map((d) =>
        d.id === docId ? { ...d, existing: checked } : d
      ),
      other: prev.other.map(
        (
          d // Added other
        ) => (d.id === docId ? { ...d, existing: checked } : d)
      ),
    }));
  };

  const handleRemove = async (docId) => {
    const serverDoc = getCallDocs.find((d) => d.document_id === docId);

    if (serverDoc) {
      await deleteMutation.mutateAsync({ id: serverDoc.id });
    } else {
      setUploadedFiles((prev) => {
        const copy = { ...prev };
        delete copy[docId];
        return copy;
      });
      setDocuments((prev) => ({
        application: prev.application.map((d) =>
          d.id === docId ? { ...d, existing: false } : d
        ),
        // Language removed
        studyDegree: prev.studyDegree.map((d) =>
          d.id === docId ? { ...d, existing: false } : d
        ),
        doubleDegree: prev.doubleDegree.map((d) =>
          d.id === docId ? { ...d, existing: false } : d
        ),
        other: prev.other.map(
          (
            d // Added other
          ) => (d.id === docId ? { ...d, existing: false } : d)
        ),
      }));
    }
  };

  const uploadMutation = useMutation({
    mutationFn: async (formData) => {
      return uploadDocuments(formData);
    },
    retry: 3,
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
    retry: 3,
    onSuccess: (_, variables) => {
      showToastSuccess(t("DOC_DELETE_SUCCESS"));
      setGetCallDocs((prev) => prev.filter((d) => d.id !== variables.id));
    },
    onError: (err) => showToastError(err.message || t("FAILED_DOC_DELETE")),
  });

  const editMutation = useMutation({
    mutationFn: editApplication,
    retry: 3,
    onSuccess: () => {
      showToastSuccess(t("APPLICATION_SUBMIT_SUCCESS"));
      queryClient.invalidateQueries(["uploadDocsData", application_id]);
    },
    onError: (err) => {
      showToastError(err.message || t("FAILED_APPLICATION_SUBMIT"));
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      const documentsData = {};
      const allDocs = flattenDocuments(documents);

      allDocs.forEach((doc) => {
        const file = uploadedFiles[doc.id];
        const isExistingChecked = doc.existing;

        if (file || isExistingChecked !== undefined) {
          const uploadId = uuidv4();

          if (file) {
            formData.append(uploadId, file, file.name);
            documentsData[uploadId] = {
              relevant_document_id: doc.id,
              title: file.name,
              existing: false,
              uploaded_at: new Date().toISOString(),
            };
          } else if (isExistingChecked === true) {
            documentsData[doc.id] = {
              relevant_document_id: doc.id,
              title: "",
              existing: true,
              uploaded_at: new Date().toISOString(),
            };
          } else if (isExistingChecked === false) {
            documentsData[doc.id] = {
              relevant_document_id: doc.id,
              title: "",
              existing: false,
              uploaded_at: new Date().toISOString(),
            };
          }
        }
      });

      formData.append(
        "data",
        JSON.stringify({ id: application_id, documents: documentsData })
      );

      await uploadMutation.mutateAsync(formData);
      queryClient.invalidateQueries(["uploadDocsData", application_id]);
    } catch (err) {
      console.error("❌ Upload failed:", err);
      showToastError(err.message || t("FAILED_DOC_UPLOAD"));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <LoadingAnimation />;
  if (isError) return <p>There is an Error</p>;

  const headerText = `${t("COURSE_HEADER")} ${translatedCourseName}`;

  const Section = ({ title, sectionKey, docs, universityName }) => {
    if (!docs || docs.length === 0) return null;

    const mandatoryCount = docs.filter((d) => d.mandatory).length;
    const doneCount = docs.filter((doc) => {
      const hasFile = Boolean(uploadedFiles[doc.id]);
      const hasServerFile = getCallDocs.some(
        (uploadedDoc) =>
          uploadedDoc.document_id === doc.id &&
          uploadedDoc.file &&
          uploadedDoc.file !== "" &&
          uploadedDoc.title &&
          uploadedDoc.title !== ""
      );
      return hasFile || hasServerFile;
    }).length;

    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          maxWidth: "1200px",
          marginBottom: "100px",
        }}
      >
        <button
          type="button"
          onClick={() => toggleSection(sectionKey)}
          className="sec-container"
        >
          <span
            style={{ fontSize: "30px", fontWeight: "bold", padding: "10px" }}
          >
            {title} <br /> <br />
            {universityName && `(${universityName})`}
          </span>
          <span style={{ fontSize: "20px", fontWeight: 500 }}>
            {doneCount}/{docs.length} • {mandatoryCount} {t("MANDTORY_FIELD")}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {openSections[sectionKey] && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{
                overflow: "hidden",
                border: "1px solid #e5e7eb",
                borderTop: "none",
                borderRadius: "0 0 10px 10px",
                padding: "16px 18px",
                background: "white",
              }}
            >
              {docs.map((doc) => {
                const matchedDoc = getCallDocs.find(
                  (uploadedDoc) => uploadedDoc.document_id === doc.id
                );

                const alreadyUploadedTitle = matchedDoc?.title;
                const newUpload = uploadedFiles[doc.id];
                const BASE_URL =
                  "https://masterbewerberportal.wiwi.uni-goettingen.de/media";

                let fileUrl = null;
                if (alreadyUploadedTitle && matchedDoc?.file) {
                  fileUrl = `${BASE_URL}/${matchedDoc.file}`;
                } else if (newUpload) {
                  fileUrl = URL.createObjectURL(newUpload);
                }

                return (
                  <div
                    key={doc.id}
                    style={{
                      marginBottom: "20px",
                      textAlign: "center",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <DocumentUploadItem
                      doc={doc}
                      onDropFile={(acceptedFiles) =>
                        handleFileUpload(doc.id, acceptedFiles[0])
                      }
                      handleFileChange={handleFileChange}
                      handleCheckboxChange={handleCheckboxChange}
                      uploadedFiles={uploadedFiles}
                      mandatory={doc.mandatory}
                      askExisting={doc.askExisting}
                      getCallDocs={getCallDocs}
                      missingDocs={missingDocs}
                      t={t}
                      progress={fileLoadProgress[doc.id] || 0}
                    />

                    {(alreadyUploadedTitle || newUpload) && (
                      <div
                        style={{
                          marginTop: "10px",
                          padding: "10px",
                          minHeight: "80px",
                          backgroundColor: "#f5f5f5",
                          borderRadius: "5px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "20px",
                          flexWrap: "wrap",
                        }}
                      >
                        <span style={{ fontWeight: "bold" }}>
                          {t("UPLOADED") || "Uploaded"}:{" "}
                          {alreadyUploadedTitle || newUpload?.name}
                        </span>

                        {fileUrl && (
                          <button
                            type="button"
                            onClick={() => setPreviewUrl(fileUrl)}
                            style={{
                              padding: "5px 10px",
                              width: "140px",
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
                            {t("PREVIEW") || "Preview"}
                          </button>
                        )}

                        <button
                          type="button"
                          class="delete-btn"
                          onClick={() => handleRemove(doc.id)}
                          title={t("REMOVE_UPLOADED_FILE") || "Remove file"}
                          style={{
                            fontSize: "20px",
                            fontWeight: "bold",
                            backgroundColor: "#dc3545",
                            color: "white",
                            border: "none",
                            borderRadius: "50%",
                            width: "50px",
                            height: "50px",
                            cursor: "pointer",
                          }}
                        >
                          <i className="fas fa-lg fa-trash" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div>
      <NavBarUserPages applicationStatus={applicationStatus} page="3" />
      <HeaderPage
        headerText={headerText}
        homeButton={true}
        hideLogout={false}
      ></HeaderPage>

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
          <p
            style={{ fontSize: "30px" }}
            dangerouslySetInnerHTML={{ __html: t("UPLOAD_DOC_DES_1") }}
          ></p>
          <p
            style={{ fontSize: "30px" }}
            dangerouslySetInnerHTML={{ __html: t("UPLOAD_DOC_DES_2") }}
          ></p>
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
                flexDirection: "column",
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
              <span
                style={{
                  fontSize: "25px",
                  fontWeight: 500,
                  color: "red",
                  marginBottom: "40px",
                }}
              >
                {t("MAX_FILE_SIZE")}
              </span>
            </div>

            <Section
              title={t("APPLICATION_DOCUMENTS") || "Application Documents"}
              sectionKey="application"
              docs={documents.application}
            />
            {/* REMOVED LANGUAGE SECTION */}

            <Section
              title={t("STUDY_DEGREE_DOCUMENTS") || "Study Degree Documents"}
              sectionKey="studyDegree"
              docs={documents.studyDegree}
            />

            {documents.doubleDegree.map((university) => (
              <Section
                key={university.universityName}
                title={"Double Degree Documents"}
                sectionKey="doubleDegree"
                docs={university.docs}
                universityName={university.universityName}
              />
            ))}

            {/* ADDED OTHER DOCUMENTS SECTION */}
            <Section
              title={t("OTHER_DOCUMENTS") || "Other Documents"}
              sectionKey="other"
              docs={documents.other}
            />

            <div className="center-button" style={{ maxWidth: "1350px" }}>
              <button
                type="submit"
                className="continue-btn"
                style={{ width: "250px" }}
                disabled={isProcessingFile || isSubmitting}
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
                position: "relative",
              }}
            >
              <button
                onClick={() => setPreviewUrl(null)}
                style={{
                  position: "absolute",
                  top: "-100px",
                  right: "10px",
                  cursor: "pointer",
                  backgroundColor: "transparent",
                  border: "none",
                  fontSize: "20px",
                  fontWeight: "bold",
                  border: "3px solid white",
                  borderRadius: "50%",
                  padding: "10px",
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
      <InputDisabler isDisabled={isLocked} />
    </div>
  );
};

export default ApplicationPage3;
