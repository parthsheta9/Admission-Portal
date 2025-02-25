import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getUploadDocsData } from "../../../Apis/User_Apis/Course_Apis";
import NavBarUserPages from "../NavBarUserPages/NavBarUserPages";
import InfoImage from "../../../Resources/info.png";
import { useTranslation } from "react-i18next";
import HeaderPage from "../Courses/CommonComponents/HeaderPage";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import { useApplicationForm } from "../../../contexts/ApplicationFormContext";

const ApplicationPage3 = () => {
  const { t, i18n } = useTranslation();
  const [documents, setDocuments] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState({});
  const { applicationId } = useApplicationForm();
  const application_id = applicationId;
  const {
    data: uploadDocsDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["uploadDocsData", application_id],
    queryFn: () => getUploadDocsData(application_id),
    enabled: Boolean(application_id),
  });

  useEffect(() => {
    if (uploadDocsDataResponse?.data) {
      const {
        application_documents = {},
        language_documents = {},
        study_degree_documents = {},
        double_degree_documents = {},
      } = uploadDocsDataResponse.data;

      // Extracting settings safely, making sure they are arrays
      const applicationSettings = application_documents.settings || [];
      const languageSettings = language_documents.settings || [];
      const studyDegreeSettings = study_degree_documents.settings || [];
      const doubleDegreeSettings = double_degree_documents.settings || [];

      // Merge all document settings
      const allDocuments = [
        ...applicationSettings,
        ...languageSettings,
        ...studyDegreeSettings,
        ...doubleDegreeSettings,
      ]
        .filter((doc) => doc) // Ensure no null values
        .map((doc) => ({
          id: doc.id,
          label: i18n.language === "de" ? doc.name_de : doc.name_en,
          description:
            i18n.language === "de" ? doc.description_de : doc.description_en,
          alreadyUploaded: Boolean(
            uploadDocsDataResponse.data?.[doc.document_id]?.existing
          ),
        }));

      setDocuments(allDocuments);

      console.log(uploadDocsDataResponse.data);
    }
  }, [uploadDocsDataResponse?.data, i18n.language]);

  const handleFileChange = (e, docId) => {
    setUploadedFiles({
      ...uploadedFiles,
      [docId]: e.target.files[0],
    });
  };

  const handleCheckboxChange = (e, docId) => {
    setDocuments((prevDocs) =>
      prevDocs.map((doc) =>
        doc.id === docId ? { ...doc, alreadyUploaded: e.target.checked } : doc
      )
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Uploaded Files:", uploadedFiles);
  };

  if (isLoading) {
    return <LoadingAnimation />;
  }
  if (isError) {
    return <p>There is an Error</p>;
  }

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
      <HeaderPage headerText="ONLINE APPLICATION FORM FOR THE MASTER'S PROGRAM IN FINANCE, ACCOUNTING, AND TAXES" />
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
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "left",
                  width: "50%",
                  padding: "10px",
                  borderRadius: "8px",
                  marginBottom: "20px",
                  textAlign: "center",
                  gap: "15px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "left",
                    justifyContent: "left",
                    gap: "8px",
                  }}
                >
                  <p style={{ fontSize: "30px" }}>{doc.label}</p>
                  <a style={{ marginTop: "8px" }}>
                    <img src={InfoImage} width="30" height="30" alt="Info" />
                  </a>
                </div>
                <p
                  style={{ fontSize: "30px", color: "#555", textAlign: "left" }}
                >
                  {doc.description}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "left",
                    justifyContent: "left",
                    gap: "8px",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={doc.alreadyUploaded}
                    onChange={(e) => handleCheckboxChange(e, doc.id)}
                    style={{ width: "20px", height: "20px", marginTop: "7px" }}
                  ></input>
                  <label style={{ fontSize: "30px" }}>
                    {doc.label} has already been uploaded
                  </label>
                </div>
                {!doc.alreadyUploaded && (
                  <div className="input-group">
                    <input
                      style={{
                        display: "block",
                        fontSize: "25px",
                        width: "100%",
                        padding: ".375rem .75rem",
                        fontSize: "25px",
                        fontWeight: "400",
                        lineHeight: "1.5",
                        color: "#212529",
                        backgroundColor: "#fff",
                        backgroundClip: "padding-box",
                        border: "1px solid #ced4da",
                        appearance: "none",
                        bordeRadius: ".25rem",
                        transition:
                          " border-color .15s ease-in-out, box-shadow .15s",
                      }}
                      type="file"
                      className="form-control"
                      accept="application/pdf"
                      onChange={(e) => handleFileChange(e, doc.id)}
                    ></input>
                  </div>
                )}
              </div>
            ))}

            <div className="center-button" style={{ maxWidth: "1350px" }}>
              <button
                type="button"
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
                type="submit"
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
    </div>
  );
};

export default ApplicationPage3;
