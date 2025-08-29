import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useApplicationForm } from "../../../contexts/ApplicationFormContext";
import { useToastError } from "../../../contexts/ToastErrorContext";
import { useForm, FormProvider } from "react-hook-form";
import NavBarUserPages from "../NavBarUserPages/NavBarUserPages";
import HeaderPage from "../Courses/CommonComponents/HeaderPage";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import AddModules from "../Courses/CommonComponents/AddModules";
import AddGermanProficiency from "../Courses/CommonComponents/AddGermanProficiency";
import AddEnglishProficiency from "../Courses/CommonComponents/AddEnglishProficiency";
import AddInternships from "../Courses/CommonComponents/AddInternships";
import AddWorkExperiences from "../Courses/CommonComponents/AddWorkExperiences";
import AddStuddyAbroad from "../Courses/CommonComponents/AddStuddyAbroad";
import CreateModuleRequirements from "../Courses/CommonComponents/CreateModuleRequirements";
import {
  getModuleRequirements,
  getfurtherInformationData,
  getUploadDocsData,
  submitApplication,
} from "../../../Apis/User_Apis/Course_Apis";


const ApplicationPage4 = () => {
  const { applicationId } = useApplicationForm();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { showToastError, showToastSuccess } = useToastError();
  const [finalData, setFinalData] = useState(null);
  const application_id = applicationId;

  const methods = useForm();

  const { data: page1Data, isLoading: loading1 } = useQuery({
    queryKey: ["moduleRequirements", application_id],
    queryFn: () => getModuleRequirements(application_id),
    enabled: Boolean(application_id),
  });

  const { data: page2Data, isLoading: loading2 } = useQuery({
    queryKey: ["furtherInformationData", application_id],
    queryFn: () => getfurtherInformationData(application_id),
    enabled: Boolean(application_id),
  });

  const { data: page3Data, isLoading: loading3 } = useQuery({
    queryKey: ["uploadDocsData", application_id],
    queryFn: () => getUploadDocsData(application_id),
    enabled: Boolean(application_id),
  });

  useEffect(() => {
    if (page1Data && page2Data && page3Data) {
      setFinalData({
        page1: page1Data.data,
        page2: page2Data.data,
        page3: page3Data.data,
      });
    }
  }, [page1Data, page2Data, page3Data]);

  const handleSubmitApplication = async () => {
    try {
      await submitApplication(application_id);
      showToastSuccess(t("APPLICATION_SUBMITTED_SUCCESSFULLY"));
      navigate("/user/course/application-submitted");
    } catch (error) {
      showToastError(t("FAILED_SUBMIT_APPLICATION"));
    }
  };

  if (loading1 || loading2 || loading3) return <LoadingAnimation />;

  return (
    <FormProvider {...methods}>
      <div>
        <NavBarUserPages />
        <HeaderPage headerText={t("REVIEW_APPLICATION")} backPath="/user/course" homeButton={true}  hideLogout={false}></HeaderPage>

        <div className="module-container">
          <div className="component-container">
            <h2>{t("REVIEW_ENTERED_DATA")}</h2>

            {/* Render Page 1 exactly as it is, but read-only */}
            {page1Data?.requirements?.map((req, index) => (
              <CreateModuleRequirements
                key={index}
                data={req}
                errors={{}}
                reqIndex={index}
                prefix={`requirement_${index}`}
              />
            ))}
            {page1Data && <AddModules isReadOnly={true} />}
            {page1Data?.german_proficieny && (
              <AddGermanProficiency isReadOnly={true} />
            )}
            {page1Data?.english_proficiency && (
              <AddEnglishProficiency isReadOnly={true} />
            )}
            {page1Data?.intership && <AddInternships isReadOnly={true} />}
            {page1Data?.work_experience && (
              <AddWorkExperiences isReadOnly={true} />
            )}
            {page1Data?.study_abroad && <AddStuddyAbroad isReadOnly={true} />}

            {/* Render Page 2 exactly as it is, but read-only */}
            {page2Data && (
              <div>
                <h3>{t("DOUBLE_DEGREE_PROGRAM")}</h3>
                {page2Data?.double_degree_applications?.settings?.map(
                  (program, index) => (
                    <div key={index}>
                      <input
                        type="text"
                        value={
                          program.applied ? t("APPLIED") : t("NOT_APPLIED")
                        }
                        readOnly
                        style={{ backgroundColor: "#f0f0f0" }}
                      />
                    </div>
                  )
                )}
              </div>
            )}

            {/* Render Page 3 exactly as it is, but read-only */}
            {page3Data && (
              <div>
                <h3>{t("UPLOADED_DOCUMENTS")}</h3>
                {page3Data?.application_documents?.settings?.map(
                  (doc, index) => (
                    <div key={index}>
                      <input
                        type="text"
                        value={
                          page3Data?.[doc.id]?.existing
                            ? t("UPLOADED")
                            : t("NOT_UPLOADED")
                        }
                        readOnly
                        style={{ backgroundColor: "#f0f0f0" }}
                      />
                    </div>
                  )
                )}
              </div>
            )}

            {/* Submit Application */}
            <div style={{ marginTop: "40px" }}>
              <button
                className="continue-btn"
                style={{
                  width: "250px",
                  backgroundColor: "#198754",
                  fontSize: "20px",
                }}
                onClick={handleSubmitApplication}
              >
                {t("SUBMIT_APPLICATION")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </FormProvider>
  );
};

export default ApplicationPage4;
