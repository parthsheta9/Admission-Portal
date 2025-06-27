import React, { useEffect, useRef } from "react";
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
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getApplicantPersonalData } from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import AdminDegreeData from "./AdminDegreeData";
import { updateApplicantPersonalDataAdmin } from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";

const AdminPersonalData = () => {
  const methods = useForm(); // Correct variable name
  const { register } = methods; // Accessing register from methods
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const application_id = "7a63c97d-f84c-4606-bfff-2b15a7c7ee53";
  const {
    data: applicantPersonalDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["applicantPersonalData", application_id],
    queryFn: () => getApplicantPersonalData({ application_id }),
    enabled: Boolean(application_id),
  });

  console.log(applicantPersonalDataResponse);
  const {
    setValue,
    watch,
    handleSubmit,
    control,
    formState: { errors },
  } = methods;

  const staticDegrees = JSON.parse(
    JSON.stringify(applicantPersonalDataResponse?.data?.study_degrees || [])
  );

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
              grade: degree.grade || "",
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

  const saveMutation = useMutation({
    mutationFn: ({ application_id, payload }) =>
      updateApplicantPersonalDataAdmin({ application_id, payload }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["applicantPersonalData", application_id],
      });
    },
    onError: (err) => {
      console.error("Save failed", err);
    },
  });

  const onSubmit = (formData) => {
    const base = applicantPersonalDataResponse?.data || {};

    // 1) Map the top‐level APDModule1 fields:
    const topLevel = {
      applicant_id: applicantPersonalDataResponse?.data?.applicant_id,
      firstname: formData["firstname-admin"],
      lastname: formData["lastname-admin"],
      gender: formData.gender,
      birthdate: formData["birthdate-admin"],
      country_of_birth_id: formData["country-of-birth-admin"],
      city_of_birth: formData["place-of-birth-admin"],
      nationality_id: formData["nationality-admin"],
      address: formData["address-admin"],
      addition_to_address: formData["additional-address-admin"],
      address_country_id: formData.country,
      city: formData["city-admin"],
      telephone: formData["phone-number-admin"],
    };

    // 2) Map the nested study_degrees array:
    const study_degrees = (formData.study_degrees || []).map((deg, idx) => ({
      // preserve existing identifiers so the backend knows which to update
      id: staticDegrees[idx].id,
      personal_data_id: staticDegrees[idx].personal_data_id,
      university_id: deg.university_id,
      type: deg.type,
      name: deg.name,
      university_type: deg.university_type,
      university_type_other: deg.university_type_other,
      university_city: deg.university_city,
      university_country_id: deg.university_country_id,
      maximum_credits: Number(deg.maximum_credits),
      finished_thesis: deg.finished_thesis === "Yes",
      finished_degree: deg.finished_degree === "Yes",
      finished_certificate: deg.finished_certificate === "Yes",
      credits: deg.credits ? Number(deg.credits) : null,
      grade: deg.grade,
      grade_german: deg.grade_german,
      grade_numerical: deg.grade_numerical,
      grade_other: deg.grade_other,
    }));

    // 3) Combine into final payload:
    const payload = {
      ...base,
      ...topLevel,
      original: false,
      study_degrees,
    };

    saveMutation.mutate({ application_id, payload });
  };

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
          onSubmit={methods.handleSubmit(onSubmit)}
        >
          <div className="admin-userInputedData">
            <PersonalData
              isReadOnly={true}
              sec_heading={"1st  Personal Information"}
              selectiveHeading={false}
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
            (field, index) => {
              return (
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
                          university_country_id={`study_degrees.${index}.university_country_id`}
                          university_id={`study_degrees.${index}.university_id`}
                        />
                      </div>

                      <div
                        style={{
                          display: "flex",
                          width: "446px",
                          marginTop: "134px",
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
                      <div
                        style={{
                          border: "2px solid grey",
                          borderRadius: "10px",
                          padding: "40px",
                          display: "flex",
                          flexDirection: "column",
                          width: "1670px",
                          boxSizing: "border-box",
                          gap: "30px",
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
                            <AdminDegreeData degree={field} index={index} />
                          </div>
                        </div>
                        <div
                          className="admin-userInputedData"
                          style={{ marginTop: "60px" }}
                        >
                          <b>Calculated grade :</b>
                          <input
                            className="admin-input-userdata"
                            type="number"
                            {...register(`study_degrees.${index}.grade`)}
                            style={{ maxWidth: "280px" }}
                          ></input>
                        </div>
                      </div>
                      <div
                        className="admin-userInputedData"
                        style={{ marginTop: "50px" }}
                      >
                        <div style={{ width: "1475px" }}>
                          <StudyData isReadOnly={true} index={index} />
                        </div>

                        <div
                          style={{
                            display: "flex",
                            width: "300px",
                            gap: "37px",
                            flexDirection: "column",
                            marginTop: "85px",
                          }}
                        >
                          <APDModule5 />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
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
          {/**  <div className="admin-userInputedData">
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
          </div>*/}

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
              onClick={() => {
                navigate("/faculty/Bewerbungsverwaltung");
              }}
              type="button"
            >
              Back
            </button>
            <button
              style={{ margin: "0px", width: "150px" }}
              className="continue-btn"
              type="submit"
            >
              Speichern
            </button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default AdminPersonalData;
