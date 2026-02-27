import React from "react";
import Arrow from "../../../Resources/arrow.png";
import { useFormContext, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useCountryData } from "../../../contexts/CountryData";
import { useUniversityData } from "../../../contexts/UniversityData";

const StudyData = ({ index, isReadOnly, adminMode = false }) => {
  const {
    register,
    control,
    formState: { errors },
    setValue,
    clearErrors,
  } = useFormContext();
  const { t } = useTranslation();

  const studyDegree = useWatch({ name: `study_degrees.${index}`, control });
  const { countryList } = useCountryData();
  const { universityList } = useUniversityData();

  const universityCountryId = studyDegree?.university_country_id;
  const selectedCountry = countryList?.find(
    (country) => String(country.id) === String(universityCountryId),
  );
  const isECTS = selectedCountry?.ects_country ?? false;

  const selectedUniId = studyDegree?.university_id;
  const selectedUni = universityList?.find(
    (uni) => String(uni.id) === String(selectedUniId),
  );

  const isHomeUniversity = selectedUni?.is_home === true;

  return (
    <div className="centerAll">
      <div className="profile-form">
        <p
          style={{ fontWeight: "bold", marginBottom: "10px", fontSize: "35px" }}
        >
          {t("PROGRESS_STUDY")}
        </p>

        {universityCountryId && isECTS === false && (
          <div className="form-group">
            <label
              htmlFor={`study_degrees.${index}.maximum_credits`}
              style={{ fontSize: "22px" }}
            >
              {t("HOW_MANY_CREDITS_NEEDED")}{" "}
              <span style={{ color: "red", fontSize: "25px" }}>*</span>
            </label>
            <input
              type="number"
              readOnly={isReadOnly}
              onKeyDown={(e) => {
                if (["e", "E", "+", "-"].includes(e.key)) {
                  e.preventDefault();
                }
              }}
              onInput={(e) =>
                (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
              }
              className={`input input-design ${
                errors?.study_degrees?.[index]?.maximum_credits
                  ? "invalid-input"
                  : ""
              }`}
              id={`study_degrees.${index}.maximum_credits`}
              {...register(`study_degrees.${index}.maximum_credits`, {
                required: !adminMode && !isECTS ? t("REQUIRED_FIELD") : false,
                onChange: () =>
                  clearErrors(`study_degrees.${index}.maximum_credits`),
              })}
              placeholder={t("MAXIMUM_CREDITS")}
              style={{
                width: "100%",
                height: "50px",
                color: adminMode ? "black" : "",
              }}
            />
          </div>
        )}

        <div className="form-group">
          <label
            htmlFor={`study_degrees.${index}.finished_degree`}
            style={{ fontSize: "22px" }}
          >
            {t("FINISHED_DEGREE")}{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <select
            style={{ color: adminMode ? "black" : "" }}
            disabled={isReadOnly}
            id={`study_degrees.${index}.finished_degree`}
            className={
              errors?.study_degrees?.[index]?.finished_degree
                ? "invalid-input"
                : ""
            }
            {...register(`study_degrees.${index}.finished_degree`, {
              required: adminMode ? false : t("REQUIRED_FIELD"),
              onChange: (e) => {
                const val = e.target.value;
                clearErrors(`study_degrees.${index}.finished_degree`);

                if (val === "Yes") {
                  setValue(`study_degrees.${index}.credits`, null);
                  setValue(`study_degrees.${index}.credits_non_ects`, null);
                  setValue(`study_degrees.${index}.finished_thesis`, null);

                  clearErrors([
                    `study_degrees.${index}.credits`,
                    `study_degrees.${index}.credits_non_ects`,
                    `study_degrees.${index}.finished_thesis`,
                  ]);
                } else if (val === "No") {
                  setValue(`study_degrees.${index}.finished_certificate`, null);
                  clearErrors(`study_degrees.${index}.finished_certificate`);
                }
              },
            })}
          >
            <option value="">{t("PLEASE_SELECT")}</option>
            <option value="Yes">{t("YES")}</option>
            <option value="No">{t("NO")}</option>
          </select>
        </div>

        {studyDegree?.finished_degree === "Yes" && (
          <div className="form-group">
            <label htmlFor={`study_degrees.${index}.finished_certificate`}>
              <img
                src={Arrow}
                style={{ width: "20px", height: "15px" }}
                alt="arrow"
              />{" "}
              {t("FINISHED_CERTIFICATE")}{" "}
              <span style={{ color: "red", fontSize: "25px" }}>*</span>
            </label>
            <select
              style={{ color: adminMode ? "black" : "" }}
              disabled={isReadOnly}
              className={
                errors?.study_degrees?.[index]?.finished_certificate
                  ? "invalid-input"
                  : ""
              }
              id={`study_degrees.${index}.finished_certificate`}
              {...register(`study_degrees.${index}.finished_certificate`, {
                required:
                  studyDegree?.finished_degree === "Yes"
                    ? t("REQUIRED_FIELD")
                    : false,
                onChange: () =>
                  clearErrors(`study_degrees.${index}.finished_certificate`),
              })}
            >
              <option value="">{t("PLEASE_SELECT")}</option>
              <option value="Yes">{t("YES")}</option>
              <option value="No">{t("NO")}</option>
            </select>
          </div>
        )}

        {studyDegree?.finished_degree === "No" && (
          <div
            style={{ display: "flex", gap: "25px", flexDirection: "column" }}
          >
            <div className="form-group">
              <label htmlFor={`study_degrees.${index}.finished_thesis`}>
                <img
                  src={Arrow}
                  style={{ width: "20px", height: "15px" }}
                  alt="arrow"
                />{" "}
                {t("FINISHED_THESIS")}{" "}
                <span style={{ color: "red", fontSize: "25px" }}>*</span>
              </label>
              <select
                style={{ color: adminMode ? "black" : "" }}
                disabled={isReadOnly}
                className={
                  errors?.study_degrees?.[index]?.finished_thesis
                    ? "invalid-input"
                    : ""
                }
                id={`study_degrees.${index}.finished_thesis`}
                {...register(`study_degrees.${index}.finished_thesis`, {
                  required:
                    studyDegree?.finished_degree === "No"
                      ? t("REQUIRED_FIELD")
                      : false,
                  onChange: () =>
                    clearErrors(`study_degrees.${index}.finished_thesis`),
                })}
              >
                <option value="">{t("PLEASE_SELECT")}</option>
                <option value="Yes">{t("YES")}</option>
                <option value="No">{t("NO")}</option>
              </select>
            </div>

            <div className="form-group">
              <label
                htmlFor={`study_degrees.${index}.${
                  isECTS ? "credits" : "credits_non_ects"
                }`}
              >
                <img
                  src={Arrow}
                  style={{ width: "20px", height: "15px" }}
                  alt="arrow"
                />{" "}
                {isECTS ? t("HOW_MANY_ECTS") : t("HOW_MANY_CREDITS")}{" "}
                <span style={{ color: "red", fontSize: "25px" }}>*</span>
              </label>
              <input
                className={
                  errors?.study_degrees?.[index]?.[
                    isECTS ? "credits" : "credits_non_ects"
                  ]
                    ? "invalid-input"
                    : ""
                }
                readOnly={isReadOnly}
                type="number"
                onKeyDown={(e) =>
                  ["e", "E", "+", "-"].includes(e.key) && e.preventDefault()
                }
                onInput={(e) =>
                  (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
                }
                {...register(
                  `study_degrees.${index}.${
                    isECTS ? "credits" : "credits_non_ects"
                  }`,
                  {
                    required:
                      !adminMode && studyDegree?.finished_degree === "No"
                        ? t("REQUIRED_FIELD")
                        : false,
                    onChange: () =>
                      clearErrors(
                        `study_degrees.${index}.${
                          isECTS ? "credits" : "credits_non_ects"
                        }`,
                      ),
                  },
                )}
                placeholder={
                  isECTS
                    ? t("PLACEHOLDER_ECTS_CREDITS_RECEIVED")
                    : t("PLACEHOLDER_CREDITS_RECEIVED")
                }
                style={{
                  width: "100%",
                  height: "50px",
                  color: adminMode ? "black" : "",
                }}
              />
            </div>
          </div>
        )}

        {isHomeUniversity && (
          <div className="form-group">
            <label htmlFor={`study_degrees.${index}.credits_other_university`}>
              {t("CREDITS_OTHER_UNIVERSITY")}{" "}
              <span style={{ color: "red", fontSize: "25px" }}>*</span>
            </label>
            <select
              style={{ color: adminMode ? "black" : "" }}
              disabled={isReadOnly}
              className={
                errors?.study_degrees?.[index]?.credits_other_university
                  ? "invalid-input"
                  : ""
              }
              id={`study_degrees.${index}.credits_other_university`}
              {...register(`study_degrees.${index}.credits_other_university`, {
                required: isHomeUniversity ? t("REQUIRED_FIELD") : false,
                onChange: () =>
                  clearErrors(
                    `study_degrees.${index}.credits_other_university`,
                  ),
              })}
            >
              <option value="">{t("PLEASE_SELECT")}</option>
              <option value="Yes">{t("YES")}</option>
              <option value="No">{t("NO")}</option>
            </select>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudyData;
