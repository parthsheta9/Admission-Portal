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
  const id = localStorage.getItem("applicationId");
  const applicant_id = localStorage.getItem("applicant_id");
  const application_form_id = localStorage.getItem("application_form_id");
  console.log(
    "id",
    id,
    "applicant_id",
    applicant_id,
    "application_form_id",
    application_form_id
  );
  const queryClient = useQueryClient();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const [documents, setDocuments] = useState({
    application: [],
    studyDegree: [],
    doubleDegree: [],
    other: [],
  });

  const [uploadedFiles, setUploadedFiles] = useState({});
  const [fileLoadProgress, setFileLoadProgress] = useState({});
  const [getCallDocs, setGetCallDocs] = useState([]);
  const [missingDocs, setMissingDocs] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const { applicationId, translatedCourseName } = useApplicationForm();
  const { showToastSuccess, showToastError } = useToastError();
  const application_id = applicationId;
  const [previewUrl, setPreviewUrl] = useState(null);
  const getDocKey = (doc) =>
    doc.parentId ? `${doc.parentId}_${doc.id}` : doc.id;
  const flattenDocuments = (grouped) => [
    ...(grouped.application || []),
    ...grouped.studyDegree.flatMap((deg) => deg.docs || []),
    ...(grouped.other || []),
    ...grouped.doubleDegree.flatMap((university) => university.docs || []),
  ];

  const [openSections, setOpenSections] = useState({
    application: true,
    studyDegree: true,
    doubleDegree: true,
    other: true,
  });

  useEffect(() => {
    const initial = {
      application: true,
      other: true,
    };

    documents.studyDegree.forEach((degree) => {
      initial[`studyDegree-${degree.degreeName}`] = true;
    });

    documents.doubleDegree.forEach((uni) => {
      initial[`doubleDegree-${uni.universityName}`] = true;
    });

    setOpenSections(initial);
  }, [documents]);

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

  const isLocked = !(
    uploadDocsDataResponse?.data?.application_status === "Missing Documents"
  );
  console.log(isLocked);
  const applicationStatus = uploadDocsDataResponse?.data?.application_status;

  useEffect(() => {
    if (!uploadDocsDataResponse?.data) return;

    const {
      application_documents = {},
      study_degree_documents = {},
      double_degree_documents = {},
      other_documents = {},
    } = uploadDocsDataResponse.data;

    const buildDocs = (
      settings = [],
      sectionData = [],
      parentId = null,
      docGroup = null
    ) =>
      (settings || []).filter(Boolean).map((doc, index) => {
        const matched = (sectionData || [])[index] || null;

        return {
          id: doc.id,
          parentId: parentId,
          docGroup: docGroup,
          relevant_document_id: doc.id,
          label: i18n.language === "de" ? doc.name_de : doc.name_en,
          description:
            i18n.language === "de" ? doc.description_de : doc.description_en,
          askExisting: doc.ask_existing || false,
          mandatory: doc.mandatory || false,
          existing: matched?.existing ?? false,
          title: matched?.title || "",
          file: matched?.file || "",
          serverRecordId: matched?.id || null,
        };
      });

    const grouped = {
      application: buildDocs(
        application_documents.settings,
        application_documents.data,
        "app",
        "application"
      ),
      studyDegree: Object.keys(study_degree_documents).map((degreeName) => ({
        degreeName,
        docs: buildDocs(
          study_degree_documents[degreeName].settings,
          study_degree_documents[degreeName].data,
          study_degree_documents[degreeName].id,
          "studyDegree"
        ),
      })),
      doubleDegree: Object.keys(double_degree_documents).map((uniName) => ({
        universityName: uniName,
        docs: buildDocs(
          double_degree_documents[uniName].settings,
          double_degree_documents[uniName].data,
          uniName,
          "doubleDegree"
        ),
      })),
      other: buildDocs(
        other_documents.settings,
        other_documents.data,
        "other",
        "other"
      ),
    };

    setDocuments(grouped);

    const allExisting = [
      ...(application_documents.data || []),
      ...Object.values(study_degree_documents).flatMap(
        (prog) => prog.data || []
      ),
      ...Object.values(double_degree_documents).flatMap(
        (uni) => uni.data || []
      ),
      ...(other_documents.data || []),
    ].filter(Boolean);

    setGetCallDocs(allExisting);
  }, [uploadDocsDataResponse?.data, i18n.language]);

  const checkMandatoryDocs = useCallback(() => {
    const allDocs = flattenDocuments(documents);
    const missing = allDocs.filter((doc) => {
      if (!doc.mandatory) return false;
      const key = getDocKey(doc);
      const hasLocalFile = !!uploadedFiles[key];
      const hasServerFile = !!doc.title;
      const hasExisting = doc.existing;
      return !(hasLocalFile || hasServerFile || hasExisting);
    });
    setMissingDocs(missing);
    return missing.length === 0;
  }, [documents, uploadedFiles]);

  const uploadSingleDocument = async (doc, file = null, existing = null) => {
    const trackingKey = getDocKey(doc);
    try {
      const formData = new FormData();
      const documentsData = {};

      if (file) {
        const uploadId = uuidv4();
        formData.append(uploadId, file, file.name);
        const payload = {
          relevant_document_id: doc.id,
          title: file.name,
          existing: false,
          uploaded_at: new Date().toISOString(),
        };
        if (doc.docGroup === "studyDegree") {
          payload.study_degree_id = doc.parentId;
        }
        documentsData[uploadId] = payload;
      } else if (existing !== null) {
        const payload = {
          relevant_document_id: doc.id,
          title: "",
          existing: existing,
          uploaded_at: new Date().toISOString(),
        };
        if (doc.docGroup === "studyDegree") {
          payload.study_degree_id = doc.parentId;
        }
        documentsData[doc.id] = payload;
      }

      formData.append(
        "data",
        JSON.stringify({ id: applicationId, documents: documentsData })
      );
      const mutationPayload = file
        ? { formData, uploadType: "file" }
        : { formData, uploadType: "existing", existing };
      await uploadMutation.mutateAsync(mutationPayload);
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setFileLoadProgress((prev) => {
        const copy = { ...prev };
        delete copy[trackingKey];
        return copy;
      });
    }
  };

  const handleSubmitApplication = async () => {
    const allMandatoryUploaded = checkMandatoryDocs();
    if (!allMandatoryUploaded) {
      showToastError(t("PLEASE_UPLOAD_MANDATORY_DOCS"));
      return;
    }

    setIsSubmitting(true);

    try {
      await editApplication({
        id,
        status: "Submitted",
      });

      showToastSuccess(t("APPLICATION_SUBMITTED"));
    } catch (error) {
      showToastError(t(error));
      console.error(error);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => navigate("/"), 1500);
    }
  };

  useEffect(() => {
    if (isProcessingFile) {
      setIsProcessingFile(false);
    }
  }, [uploadedFiles, isProcessingFile]);

  const handleFileUpload = (doc, file) => {
    if (!file) return;
    setIsProcessingFile(true);
    setUploadedFiles((prevFiles) => ({
      ...prevFiles,
      [getDocKey(doc)]: file,
    }));
    uploadSingleDocument(doc, file);
  };

  const handleFileChange = async (e, doc) => {
    const file = e.target.files[0];
    if (!file) return;

    const key = getDocKey(doc);
    setFileLoadProgress((prev) => ({ ...prev, [key]: 10 }));

    const fileReader = new FileReader();
    fileReader.onload = () => {
      setUploadedFiles((prev) => ({ ...prev, [key]: file }));
      setFileLoadProgress((prev) => ({ ...prev, [key]: 80 }));
      uploadSingleDocument(doc, file);
    };
    fileReader.readAsArrayBuffer(file);
  };

  const updateDocExisting = (prevDocs, docKey, nextExisting) => {
    const update = (d) => (getDocKey(d) === docKey ? { ...d, existing: nextExisting } : d);

    return {
      ...prevDocs,
      application: (prevDocs.application || []).map(update),
      other: (prevDocs.other || []).map(update),
      studyDegree: (prevDocs.studyDegree || []).map((deg) => ({
        ...deg,
        docs: (deg.docs || []).map(update),
      })),
      doubleDegree: (prevDocs.doubleDegree || []).map((uni) => ({
        ...uni,
        docs: (uni.docs || []).map(update),
      })),
    };
  };

  const handleCheckboxChange = async (e, doc) => {
    const checked = e.target.checked;
    const docKey = getDocKey(doc);
    const previousExisting = doc.existing;

    // Optimistic UI update (better UX)
    setDocuments((prev) => updateDocExisting(prev, docKey, checked));

    try {
      const formData = new FormData();
      const documentsData = {
        [doc.id]: {
          relevant_document_id: doc.id,
          title: "",
          existing: checked,
          uploaded_at: new Date().toISOString(),
          ...(doc.docGroup === "studyDegree" ? { study_degree_id: doc.parentId } : {}),
        },
      };

      formData.append(
        "data",
        JSON.stringify({ id: applicationId, documents: documentsData })
      );

      await uploadMutation.mutateAsync({
        formData,
        uploadType: "existing",
        existing: checked,
        suppressErrorToast: true,
      });
    } catch (_err) {
      // rollback optimistic update
      setDocuments((prev) => updateDocExisting(prev, docKey, previousExisting));
      showToastError(t("FAILED_DOC_UPLOAD"));
    }
  };

  const handleRemove = async (doc) => {
    if (doc.serverRecordId) {
      await deleteMutation.mutateAsync({ id: doc.serverRecordId });
    } else {
      setUploadedFiles((prev) => {
        const copy = { ...prev };
        delete copy[getDocKey(doc)];
        return copy;
      });
    }
  };
  const uploadMutation = useMutation({
    mutationFn: async ({ formData }) => {
      return uploadDocuments(formData);
    },
    retry: 3,
    onSuccess: (_data, variables) => {
      if (variables?.uploadType === "existing") {
        // Only toast on marking as existing (UX). On uncheck we keep it silent.
        if (variables?.existing === true) {
          showToastSuccess(t("DOC_EXISTING_SUCCESS"));
        }
      } else {
        showToastSuccess(t("DOC_UPLOAD_SUCCESS"));
      }
      queryClient.invalidateQueries(["uploadDocsData", application_id]);
    },
    onError: (_err, variables) => {
      if (variables?.suppressErrorToast) return;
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

  if (isLoading) return <LoadingAnimation />;
  if (isError) return <p>There is an Error</p>;

  const headerText = `${t("APPLICATION_HEADER")} ${translatedCourseName}`;

  const Section = ({ title, sectionKey, docs, universityName }) => {
    if (!docs || docs.length === 0) return null;

    const mandatoryCount = docs.filter((d) => d.mandatory).length;
    const doneCount = docs.filter((doc) => {
      const hasFile = Boolean(uploadedFiles[doc.uniqueId]);
      const hasServerFile = Boolean(doc.title && doc.file);
      const isChecked = doc.existing;
      return hasFile || hasServerFile || isChecked;
    }).length;

    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          maxWidth: "1600px",
          marginBottom: "100px",
        }}
      >
        <button
          type="button"
          onClick={() => toggleSection(sectionKey)}
          className="sec-container"
        >
          <span
            style={{ fontSize: "30px", fontWeight: "bold", padding: "10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}
          >
            {title} <br /> <br />
            {universityName && `(${universityName})`}
          </span>
          <span style={{ fontSize: "20px", fontWeight: 500 }}>
            {doneCount}/{docs.length} • {mandatoryCount}{" "}
            {t("MANDATORY_DOCUMENT")}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {openSections[sectionKey] && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: "auto",
                opacity: 1,

                transitionEnd: {
                  overflow: openSections[sectionKey] ? "visible" : "hidden",
                },
              }}
              exit={{
                height: 0,
                opacity: 0,
                transition: { duration: 0.2 },
                overflow: "hidden",
              }}
              style={{
                overflow: "hidden",
                border: "1px solid #e5e7eb",
                borderTop: "none",
                borderRadius: "0 0 10px 10px",
                padding: "16px 18px",
                background: "white",
                zIndex: openSections[sectionKey] ? 10 : 1,
              }}
            >
              {docs.map((doc) => {
                const alreadyUploadedTitle = doc.title;
                const alreadyUploadedFile = doc.file;
                const docKey = getDocKey(doc);
                const newUpload = uploadedFiles[docKey];
                const progress = fileLoadProgress[docKey] || 0;

                const BASE_URL =
                  "https://masterbewerberportal.wiwi.uni-goettingen.de/media";
                let fileUrl = null;
                if (alreadyUploadedTitle && alreadyUploadedFile) {
                  fileUrl = `${BASE_URL}/${alreadyUploadedFile}`;
                } else if (newUpload) {
                  fileUrl = URL.createObjectURL(newUpload);
                }

                return (
                  <div
                    key={docKey}
                    style={{
                      marginBottom: "20px",
                      textAlign: "center",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <DocumentUploadItem
                      doc={doc}
                      docKey={docKey}
                      onDropFile={(acceptedFiles) =>
                        handleFileUpload(doc, acceptedFiles[0])
                      }
                      handleFileChange={(e) => handleFileChange(e, doc)}
                      handleCheckboxChange={(e) => handleCheckboxChange(e, doc)}
                      uploadedFiles={uploadedFiles}
                      mandatory={doc.mandatory}
                      askExisting={doc.askExisting}
                      getCallDocs={getCallDocs}
                      missingDocs={missingDocs}
                      t={t}
                      progress={progress}
                    />

                    {(alreadyUploadedTitle || newUpload) && (
                      <div
                        style={{
                          marginTop: "10px",
                          padding: "10px",
                          backgroundColor: "#f5f5f5",
                          borderRadius: "5px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "20px",
                        }}
                      >
                        <span style={{ fontWeight: "bold" }}>
                          {t("UPLOADED")}:{" "}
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
                          onClick={() => handleRemove(doc)}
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
            dangerouslySetInnerHTML={{ __html: t("UPLOAD_DOC_DES_2") }}
          ></p>
        </div>

        <div>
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
                width: "1600px",
              }}
            >
              <span
                style={{
                  color: "red",
                  fontSize: "25px",
                  fontWeight: 500,
                  marginBottom: "40px",
                }}
              >
                * {t("MANDATORY_DOCUMENT")}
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

            {documents.studyDegree.map((degree) => (
              <Section
                key={degree.degreeName}
                title={degree.degreeName}
                sectionKey={`studyDegree-${degree.degreeName}`}
                docs={degree.docs}
              />
            ))}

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
          </div>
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
