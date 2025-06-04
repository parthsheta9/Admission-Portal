import React, { useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import PersonalData from "../../User_Pages/ProfileBearbeiten/PersonalData";
import "../../User_Pages/ProfileBearbeiten/ProfileBearbeiten.css";
import UniData from "../../User_Pages/ProfileBearbeiten/UniData";
import StudyData from "../../User_Pages/ProfileBearbeiten/StudyData";
import APDModule1 from "./APDModule1";
import APDModule2 from "./APDModule2";
import APDModule3 from "./APDModule3";
import DegreeData from "../../User_Pages/ProfileBearbeiten/DegreeData";
import CertificateData from "../../User_Pages/ProfileBearbeiten/CertificateData";
import FurtherInformaton from "./FurtherInformaton";
import APDModule4 from "./APDModule4";
import APDModule5 from "./APDModule5";
import { useQuery } from "@tanstack/react-query";
import { getApplicantPersonalData } from "../../../Apis/User_Apis/ApplicantData_APIs";

const AdminPersonalData = () => {
  const methods = useForm(); // Correct variable name
  const { register } = methods; // Accessing register from methods
  const applicant_id = "7a63c97d-f84c-4606-bfff-2b15a7c7ee53";
  const {
    data: applicantPersonalDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["applicantPersonalData", applicant_id],
    queryFn: () => getApplicantPersonalData(applicant_id),
    enabled: Boolean(applicant_id),
  });
  const {
    setValue,
    watch,
    handleSubmit,
    control,
    formState: { errors },
  } = methods;
  useEffect(() => {
    const PersonalData = applicantPersonalDataResponse?.data;
    const studyDegrees =
      applicantPersonalDataResponse?.data?.study_degrees || [];
    const genderAPIValue = PersonalData?.gender; // Direct value from API, e.g., "U"
    const genderUIValue = genderAPIValue || ""; // Default to empty string if undefined

    console.log(PersonalData);
    setValue("gender", genderUIValue);

    if (applicantPersonalDataResponse?.data) {
      setValue("firstname", PersonalData.firstname || "");
      setValue("lastname", PersonalData.lastname || "");
      setValue("gender", genderUIValue);
      setValue("birthdate", PersonalData.birthdate || "");
      setValue("address", PersonalData.address || "");
      setValue("city_of_birth", PersonalData.city_of_birth || "");
      setValue("addition_to_address", PersonalData.addition_to_address || "");
      setValue("postal_code", PersonalData.postal_code || "");
      setValue("city", PersonalData.city || "");
      setValue("telephone", PersonalData.telephone || "");
      setValue("qualification_type", PersonalData.qualification_type || "");
      setValue("qualification_date", PersonalData.qualification_date || "");
      setValue("qualification_city", PersonalData.qualification_city || "");
      setValue(
        "qualification_country_id",
        PersonalData.qualification_country_id || ""
      );
      setValue(
        "study_degrees",
        studyDegrees.length > 0
          ? studyDegrees.map((degree) => ({
              university_id: degree.university_id || "",
              university_city: degree.university_city || "",
              university_country_id: degree.university_country_id || "",
              university_type: degree.university_type || "",
              university_type_other: degree.university_type_other || "",
              matriculation_number: degree.matriculation_number || null,
              type: degree.type || "",
              type_other: degree.type_other || "",
              maximum_credits: degree.maximum_credits || null,
              //        university_other: degree.university_other || "",
              name: degree.name || "",
              finished_thesis: degree.finished_thesis ? "Yes" : "No",
              finished_certificate: degree.finished_certificate ? "Yes" : "No",
              further_degrees_yes: degree.further_degrees_yes || "",
              credits: degree.credits ? String(degree.credits) : "",
              credits_other_university: degree.credits_other_university || "",
              grade_german: degree.grade_german || "",
              grade_numerical: degree.grade_numerical || "",
              grade_numerical_best: degree.grade_numerical_best || "",
              grade_numerical_min: degree.grade_numerical_min || "",
              grade_other: degree.grade_other || "",
              grade_other_best: degree.grade_other_best || "",
              grade_other_min: degree.grade_other_min || "",
            }))
          : [{}] // Initialize with an empty object if no degrees exist
      );
    }
  }, [applicantPersonalDataResponse?.data, setValue]);

  return (
    <div>
      <FormProvider {...methods}>
        <form
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
          onSubmit={methods.handleSubmit((data) => console.log(data))}
        >
          <div className="admin-userInputedData">
            <PersonalData
              isReadOnly={true}
              sec_heading={"1st  Personal Information"}
            />
            <div className="admin-userChangedData">
              <APDModule1 />
            </div>
          </div>
          <div
            className="admin-userInputedData"
            style={{ justifyContent: "left", marginTop: "40px" }}
          >
            <b
              style={{ fontSize: "35px", textAlign: "left" }}
              className="sec-header"
            >
              2. Information about the final degree
            </b>
          </div>

          {applicantPersonalDataResponse?.data?.study_degrees.map(
            (field, index) => (
              <div key={field.id}>
                <div>
                  <div
                    style={{ marginTop: "60px" }}
                    className="admin-userInputedData"
                  >
                    <div style={{ width: "1075px" }}>
                      <UniData
                        sec_heading={
                          "2nd  degree on the basis of which the application is made"
                        }
                        isReadOnly={true}
                        index={index}
                      />
                    </div>

                    <div
                      style={{
                        display: "flex",
                        width: "446px",
                        marginTop: "175px",
                        gap: "35px",
                        flexDirection: "column",
                      }}
                    >
                      <APDModule2 />
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      marginTop: "83px",
                      width: "286.13px",
                    }}
                  >
                    <div className="admin-userInputedData">
                      <div style={{ maxWidth: "800px" }}>
                        <DegreeData isReadOnly={true} index={index} />
                      </div>

                      <div
                        style={{
                          display: "flex",
                          width: "800px",
                          gap: "37px",
                          flexDirection: "column",
                        }}
                      >
                        <DegreeData index={index} />
                      </div>
                    </div>
                    <div className="admin-userInputedData">
                      <div style={{ width: "1475px" }}>
                        <StudyData isReadOnly={true} index={index} />
                      </div>

                      <div
                        style={{
                          display: "flex",
                          width: "300px",
                          gap: "37px",
                          flexDirection: "column",
                          marginTop: "135px",
                        }}
                      >
                        <APDModule5 />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          )}
          <div className="admin-userInputedData">
            <div style={{ width: "1475px" }}>
              <CertificateData isReadOnly={true} />
            </div>

            <div
              style={{
                display: "flex",
                width: "600px",
                gap: "37px",
                flexDirection: "column",
                marginTop: "135px",
              }}
            >
              <APDModule3 />
            </div>
          </div>
          <div className="admin-userInputedData">
            <FurtherInformaton isReadOnly={false} />
            <div
              style={{
                display: "flex",
                width: "600px",
                gap: "35px",
                flexDirection: "column",
                marginTop: "185px",
              }}
            >
              <APDModule4 />
            </div>
          </div>

          <div
            className="admin-userInputedData"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "80px",
              marginBottom: "300px",
            }}
          >
            <button
              className="delete-btn"
              style={{
                width: "100px",
                height: "50px",
                borderRadius: "5px",
              }}
              //  onClick={goBack}
              type="button"
            >
              Back
            </button>
            <button
              style={{ margin: "0px", width: "150px" }}
              className="continue-btn"
              type="submit"
            >
              Continue
            </button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default AdminPersonalData;
