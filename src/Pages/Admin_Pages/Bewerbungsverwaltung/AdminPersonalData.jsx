import React, { useEffect, useMemo } from "react";
import { useForm, FormProvider } from "react-hook-form";
import PersonalData from "../../User_Pages/ProfileBearbeiten/PersonalData";
import "../../User_Pages/ProfileBearbeiten/ProfileBearbeiten.css";
import UniData from "../../User_Pages/ProfileBearbeiten/UniData";
import StudyData from "../../User_Pages/ProfileBearbeiten/StudyData";
import APDModule1 from "./APDModule1";
import APDModule2 from "./APDModule2";
import APDModule3 from "./APDModule3";
import APDModule5 from "./APDModule5";
import DegreeData from "../../User_Pages/ProfileBearbeiten/DegreeData";
import CertificateData from "../../User_Pages/ProfileBearbeiten/CertificateData";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getApplicantPersonalData } from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import AdminDegreeData from "./AdminDegreeData";
import { updateApplicantPersonalDataAdmin } from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import { useCountryData } from "../../../contexts/CountryData";
import LoadingAnimation from "../../User_Pages/LoadingAnimation/LoadingAnimation";
import { useToastError } from "../../../contexts/ToastErrorContext";
import { useAuth } from "../../../contexts/AuthContext";
import Header from "../AdminCommonComponents/Header";

const AdminPersonalData = () => {
  const methods = useForm();
  const { register } = methods;
  const navigate = useNavigate();
  const { user } = useAuth();

  const queryClient = useQueryClient();
  const application_id = localStorage.getItem("application_id");
  const { showToastError, showToastSuccess } = useToastError();

  const handleBack = () => {
    navigate("/faculty/Bewerbungsverwaltung");
  };
  const {
    data: applicantOriginalData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["applicantOriginalData", application_id],
    queryFn: () => getApplicantPersonalData({ application_id, flag: true }),
    enabled: Boolean(application_id),
  });

  const {
    data: applicantEditedData,
    isLoading: isLoadingEdited,
    isError: isErrorEdited,
  } = useQuery({
    queryKey: ["applicantEditedData", application_id],
    queryFn: () => getApplicantPersonalData({ application_id, flag: false }),
    enabled: Boolean(application_id),
  });

  console.log("True", applicantOriginalData);
  console.log("False", applicantEditedData);
  const {
    setValue,
    watch,
    handleSubmit,
    control,
    formState: { errors },
  } = methods;

  const staticDegrees = JSON.parse(
    JSON.stringify(applicantOriginalData?.data?.study_degrees || []),
  );

  useEffect(() => {
    const PersonalData = applicantOriginalData?.data;
    const studyDegrees = applicantOriginalData?.data?.study_degrees || [];
    const genderAPIValue = PersonalData?.gender;
    const genderUIValue = genderAPIValue || "";

    setValue("gender", genderUIValue);

    if (applicantOriginalData?.data) {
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
        PersonalData.qualification_country_id || "",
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
              primary: degree.primary || false,
              finished_degree: degree.finished_degree ? "Yes" : "No",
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
          : [{}],
      );
    }
  }, [applicantOriginalData?.data, setValue]);

  useEffect(() => {
    const edit = applicantEditedData?.data;
    const original = applicantOriginalData?.data;
    const source = edit || original;
    if (!source) return;

    const scalarMap = {
      firstname: "firstname_admin",
      lastname: "lastname_admin",
      birthdate: "birthdate_admin",
      country_of_birth_id: "country_of_birth_admin",
      city_of_birth: "place_of_birth_admin",
      nationality_id: "nationality_admin",
      address: "address_admin",
      addition_to_address: "additional_address_admin",
      address_country_id: "country_admin",
      city: "city_admin",
      postal_code: "postal_code_admin",
      telephone: "phone_number_admin",
    };

    setValue("gender_admin", source.gender ?? "");
    setValue(
      "qualification_country_id_admin",
      source.qualification_country_id ?? "",
    );
    setValue("qualification_city_admin", source.qualification_city ?? "");
    setValue("qualification_type_admin", source.qualification_type ?? "");
    setValue("qualification_date_admin", source.qualification_date ?? "");

    Object.entries(scalarMap).forEach(([apiKey, formKey]) => {
      setValue(formKey, source[apiKey] ?? "");
    });

    const originalDegrees = original?.study_degrees || [];
    const editedDegrees = edit?.study_degrees || [];

    const mergedDegrees =
      originalDegrees.length > 0
        ? originalDegrees.map((origDeg) => {
            const match = editedDegrees.find(
              (ed) => ed?.index === origDeg?.index,
            );
            const merged = match ? { ...origDeg, ...match } : origDeg;
            return merged;
          })
        : editedDegrees;

    setValue(
      "study_degrees_admin",
      mergedDegrees.length > 0
        ? mergedDegrees.map((degree) => {
            return {
              id: degree.id ?? null,
              index: degree.index ?? null,
              personal_data_id: degree.personal_data_id ?? null,
              primary: degree.primary ?? false,
              university_id: degree.university_id ?? "",
              university_city: degree.university_city ?? "",
              university_country_id: degree.university_country_id ?? "",
              university_type: degree.university_type ?? "",
              university_type_other: degree.university_type_other ?? "",
              matriculation_number: degree.matriculation_number ?? null,
              type: degree.type ?? "",
              type_other: degree.type_other ?? "",
              maximum_credits: degree.maximum_credits ?? null,
              name: degree.name ?? "",
              finished_degree:
                degree.finished_degree === true
                  ? "Yes"
                  : degree.finished_degree === false
                    ? "No"
                    : (degree.finished_degree ?? ""),
              finished_thesis:
                degree.finished_thesis === true
                  ? "Yes"
                  : degree.finished_thesis === false
                    ? "No"
                    : (degree.finished_thesis ?? ""),
              finished_certificate:
                degree.finished_certificate === true
                  ? "Yes"
                  : degree.finished_certificate === false
                    ? "No"
                    : (degree.finished_certificate ?? ""),
              further_degrees_yes: degree.further_degrees_yes ?? "",
              credits:
                degree.credits != null && degree.credits !== ""
                  ? String(degree.credits)
                  : "",
              credits_non_ects:
                degree.credits_non_ects != null &&
                degree.credits_non_ects !== ""
                  ? String(degree.credits_non_ects)
                  : "",
              credits_other_university:
                degree.credits_other_university === true
                  ? "Yes"
                  : degree.credits_other_university === false
                    ? "No"
                    : (degree.credits_other_university ?? ""),
              grade: degree.grade ?? "",
              grade_german: degree.grade_german ?? "",
              grade_numerical: degree.grade_numerical ?? "",
              grade_numerical_best: degree.grade_numerical_best ?? "",
              grade_numerical_min: degree.grade_numerical_min ?? "",
              grade_other: degree.grade_other ?? "",
              grade_other_best: degree.grade_other_best ?? "",
              grade_other_min: degree.grade_other_min ?? "",
            };
          })
        : [{}],
    );
  }, [applicantEditedData?.data, applicantOriginalData?.data, setValue]);

  const saveMutation = useMutation({
    mutationFn: (data) => updateApplicantPersonalDataAdmin(data),
    throwOnError: false,
    onSuccess: () => {
      showToastSuccess("Daten erfolgreich gespeichert");
      queryClient.invalidateQueries({
        queryKey: ["applicantOriginalData", application_id],
      });
      queryClient.invalidateQueries({
        queryKey: ["applicantEditedData", application_id],
      });
    },

    onError: (err) => {
      showToastError(`${err}`);
    },
  });

  const onSubmit = (formData) => {
    const normalizeGrade = (val) => {
      if (val == null || val === "") return null;
      return String(val).replace(".", ",");
    };

    const topLevel = {
      applicant_id: applicantOriginalData?.data?.applicant_id,
      firstname: formData["firstname_admin"],
      lastname: formData["lastname_admin"],
      gender: formData["gender_admin"],
      birthdate: formData["birthdate_admin"],
      country_of_birth_id: formData["country_of_birth_admin"],
      city_of_birth: formData["place_of_birth_admin"],
      nationality_id: formData["nationality_admin"],
      address: formData["address_admin"],
      addition_to_address: formData["additional_address_admin"],
      address_country_id: formData["country_admin"],
      city: formData["city_admin"],
      postal_code: formData["postal_code_admin"],
      telephone: formData["phone_number_admin"],
      qualification_country_id: formData["qualification_country_id_admin"],
      qualification_city: formData["qualification_city_admin"],
      qualification_type: formData["qualification_type_admin"],
      qualification_date: formData["qualification_date_admin"],
      editor_id: user?.id ? user?.id : "",
    };

    const study_degrees = (formData.study_degrees_admin || []).map(
      (deg, idx) => {
        const original = staticDegrees[idx];

        return {
          id: deg.id ?? original?.id,
          index: deg.index ?? original?.index,
          personal_data_id: deg.personal_data_id ?? original?.personal_data_id,
          university_id: deg.university_id,
          type: deg.type,
          name: deg.name,
          university_type: deg.university_type,
          university_type_other: deg.university_type_other,
          university_city: deg.university_city,
          university_country_id: deg.university_country_id,
          maximum_credits: deg.maximum_credits
            ? Number(deg.maximum_credits)
            : null,
          finished_thesis:
            deg.finished_thesis === "Yes"
              ? true
              : deg.finished_thesis === "No"
                ? false
                : null,
          finished_degree:
            deg.finished_degree === "Yes"
              ? true
              : deg.finished_degree === "No"
                ? false
                : null,
          finished_certificate:
            deg.finished_certificate === "Yes"
              ? true
              : deg.finished_certificate === "No"
                ? false
                : null,
          credits: deg.credits ? Number(deg.credits) : null,
          credits_non_ects: deg.credits_non_ects
            ? Number(deg.credits_non_ects)
            : null,
          credits_other_university:
            deg.credits_other_university === "Yes"
              ? true
              : deg.credits_other_university === "No"
                ? false
                : null,
          matriculation_number: deg.matriculation_number
            ? Number(deg.matriculation_number)
            : null,
          grade: deg.grade ?? null,
          grade_german: normalizeGrade(deg.grade_german),
          grade_numerical: normalizeGrade(deg.grade_numerical),
          grade_numerical_best: normalizeGrade(deg.grade_numerical_best),
          grade_numerical_min: normalizeGrade(deg.grade_numerical_min),
          grade_other: deg.grade_other ?? null,
          grade_other_best: deg.grade_other_best ?? null,
          grade_other_min: deg.grade_other_min ?? null,
          primary: !!deg.primary,
        };
      },
    );

    const payload = {
      application_id,
      //  ...base,
      ...topLevel,
      original: false,
      study_degrees,
    };

    console.log("Payload", payload);

    saveMutation.mutate(payload);
  };
  const lastEditedMessage = useMemo(() => {
    const editData = applicantEditedData?.data;

    if (!editData || !editData.last_edited) return null;

    const date = new Date(editData.last_edited);

    const formattedDate = date.toLocaleString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    return (
      <div
        style={{
          backgroundColor: "#d9edf7",
          color: "#31708f",
          padding: "15px 20px",
          borderRadius: "5px",
          border: "1px solid #bce8f1",
          marginBottom: "20px",
          width: "100%",
          maxWidth: "1770px",
          fontSize: "18px",
          textAlign: "center",
        }}
      >
        <i className="fas fa-info-circle" style={{ marginRight: "10px" }}></i>
        Dieses Profil wurde zuletzt am <strong>
          {formattedDate} Uhr
        </strong> von{" "}
        <strong>{editData.editor_name || "einem Fakultätsmitglied"}</strong>{" "}
        geändert.
      </div>
    );
  }, [applicantEditedData]);

  const activeFirstName = localStorage.getItem("applicant_firstname");
  const activeLastName = localStorage.getItem("applicant_lastname");
  if (isLoading && isLoadingEdited) {
    return <LoadingAnimation />;
  }

  return (
    <div>
      <Header
        headerDescription=""
        buttons={[
          {
            text: "Zur Bewerbungsübersicht",
            onClick: handleBack,
            type: "button",
            bgColor: "#337AB7",
            style: { width: "290px" },
          },
        ]}
      ></Header>

      {activeFirstName && (
        <div
          style={{
            backgroundColor: "#d9edf7",
            color: "#31708f",
            padding: "10px 20px",
            textAlign: "center",
            fontSize: "30px",
            fontWeight: "bold",
            height: "40px",
            borderBottom: "1px solid #bce8f1",
          }}
        >
          <i className="fas fa-user-circle" style={{ marginRight: "10px" }}></i>
          Aktuell ausgewähltes Profil: {activeFirstName} {activeLastName}
        </div>
      )}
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
          <div style={{ marginTop: "110px" }}>{lastEditedMessage}</div>
          <div style={{ marginTop: "90px" }} className="admin-userInputedData">
            <PersonalData
              isReadOnly={true}
              sec_heading={"Angaben zur Person"}
              selectiveHeading={false}
              adminMode={true}
            />
            <div className="admin-userChangedData" style={{}}>
              <APDModule1 />
            </div>
          </div>
          <div
            className="admin-userInputedData"
            style={{ marginTop: "100px", marginBottom: "50px" }}
          >
            <div style={{ width: "1475px" }}>
              <CertificateData isReadOnly={true} adminMode={true} />
            </div>

            <div
              style={{
                display: "flex",
                width: "600px",
                gap: "37px",
                flexDirection: "column",
                marginTop: "170px",
              }}
            >
              <APDModule3 />
            </div>
          </div>
          <div
            className="admin-userInputedData"
            style={{ justifyContent: "left", marginTop: "80px" }}
          ></div>

          {applicantOriginalData?.data?.study_degrees.map((field, index) => {
            return (
              <div key={field.id}>
                <div>
                  <div
                    style={{ marginTop: "30px" }}
                    className="admin-userInputedData"
                  >
                    <div style={{ width: "1075px" }}>
                      <UniData
                        Primary={true}
                        adminMode={false}
                        isReadOnly={true}
                        index={index}
                        primaryFieldName={`study_degrees_admin.${index}.primary`}
                        university_country_id={watch(
                          `study_degrees.${index}.university_country_id`,
                        )}
                        university_id={watch(
                          `study_degrees.${index}.university_id`,
                        )}
                      />
                    </div>

                    <div
                      style={{
                        display: "flex",
                        width: "446px",
                        marginTop: "317px",
                        gap: "37px",
                        flexDirection: "column",
                      }}
                    >
                      <APDModule2
                        index={index}
                        showMatriculation={
                          applicantOriginalData?.data?.study_degrees?.[index]
                            ?.matriculation_number != null
                        }
                      />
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
                        width: "1770px",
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
                            marginLeft: "50px",
                            marginBottom: "20px",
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
                          {...register(`study_degrees_admin.${index}.grade`)}
                          style={{ maxWidth: "280px" }}
                        ></input>
                      </div>
                    </div>
                    <div
                      className="admin-userInputedData"
                      style={{ marginTop: "50px" }}
                    >
                      <div style={{ width: "1475px" }}>
                        <StudyData
                          isReadOnly={true}
                          index={index}
                          adminMode={true}
                        />
                      </div>

                      <div
                        style={{
                          display: "flex",
                          width: "300px",
                          gap: "25px",
                          flexDirection: "column",
                          marginTop: "145px",
                        }}
                      >
                        <APDModule5 index={index} />
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    marginTop: "120px",
                    marginBottom: "50px",
                    height: "6px",
                    width: "100%",
                    backgroundColor: "black",
                  }}
                  className="subtle-line"
                ></div>
              </div>
            );
          })}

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
              justifyContent: "flex-end",
              alignItems: "center",
              marginTop: "80px",
              marginBottom: "300px",
            }}
          >
            <button
              style={{
                margin: "0px",
                width: "150px",
                backgroundColor: "#5cb85c",
                color: "white",
              }}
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
