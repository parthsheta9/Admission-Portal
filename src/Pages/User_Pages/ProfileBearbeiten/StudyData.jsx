import React from "react";
import Arrow from "../../../Resources/arrow.png";
import { useFormContext, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useCountryData } from "../../../contexts/CountryData";
import { useUniversityData } from "../../../contexts/UniversityData";

const StudyData = ({ index }) => {
  const {
    register,
    control,
    watch,
    formState: { errors },
    setValue,
  } = useFormContext();
  const { t } = useTranslation();

  // Use useWatch to get current values of this study degree
  const studyDegree = useWatch({ name: `study_degrees.${index}`, control });
  console.log("studyDegree", studyDegree);
  const universityCountryId = watch(
    `study_degrees.${index}.university_country_id`
  );
  const { countryList } = useCountryData();
  const { universityList } = useUniversityData();
  const selectedUniId = studyDegree?.university_id;
  const selectedUni = universityList?.find((uni) => uni.id === selectedUniId);

  // 4. Check if the name matches exactly
  const isGoettingen =
    selectedUni?.name === "Georg-August-Universität Göttingen" ||
    selectedUni?.uni_name === "Georg-August-Universität Göttingen";
  // Find the selected country based on its id
  const selectedCountry = countryList?.find(
    (country) => country.id === universityCountryId
  );

  const isECTS = selectedCountry?.ects_country ?? false;

  const finishedDegree = studyDegree?.finished_degree || "Yes"; // default "Yes"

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
                required: t("REQUIRED_FIELD"),
              })}
              placeholder={t("MAXIMUM_CREDITS")}
              style={{ width: "100%", height: "50px" }}
            />
          </div>
        )}
        {/* Finished degree? */}
        <div className="form-group">
          <label
            htmlFor={`study_degrees.${index}.finished_degree`}
            style={{ fontSize: "22px" }}
          >
            {t("FINISHED_DEGREE")}{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <select
            id={`study_degrees.${index}.finished_degree`}
            {...register(`study_degrees.${index}.finished_degree`, {
              required: t("REQUIRED_FIELD"),
            })}
            value={studyDegree?.finished_degree || ""}
            className={` ${
              errors?.study_degrees?.[index]?.finished_degree
                ? "invalid-input"
                : ""
            }`}
            onChange={(e) => {
              const val = e.target.value;
              setValue(`study_degrees.${index}.finished_degree`, val, {
                shouldValidate: true,
                shouldDirty: true,
              });

              if (val === "Yes") {
                setValue(`study_degrees.${index}.credits`, null, {
                  shouldValidate: true,
                  shouldDirty: true,
                });
                setValue(`study_degrees.${index}.credits_non_ects`, null, {
                  shouldValidate: true,
                  shouldDirty: true,
                });
                setValue(`study_degrees.${index}.finished_thesis`, "", {
                  shouldValidate: true,
                  shouldDirty: true,
                });
              }
              if (val === "No") {
                setValue(`study_degrees.${index}.finished_certificate`, "", {
                  shouldValidate: true,
                  shouldDirty: true,
                });
                setValue(
                  `study_degrees.${index}.credits_other_university`,
                  "",
                  { shouldValidate: true, shouldDirty: true }
                );
              }
            }}
          >
            <option value="">{t("PLEASE_SELECT")}</option>
            <option value="Yes">{t("YES")}</option>
            <option value="No">{t("NO")}</option>
          </select>
        </div>

        {isGoettingen && (
          <div className="form-group">
            <label htmlFor={`study_degrees.${index}.credits_other_university`}>
              {t("CREDITS_OTHER_UNIVERSITY")}{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
            </label>
            <select
              className={` ${
                errors?.study_degrees?.[index]?.credits_other_university
                  ? "invalid-input"
                  : ""
              }`}
              style={{ width: "100%", height: "50px" }}
              id={`study_degrees.${index}.credits_other_university`}
              {...register(`study_degrees.${index}.credits_other_university`, {
                required: t("REQUIRED_FIELD"),
              })}
              defaultValue={studyDegree?.credits_other_university || ""}
            >
              <option value="" disabled hidden>
                {t("PLEASE_SELECT")}
              </option>
              <option value="Yes">{t("YES")}</option>
              <option value="No">{t("NO")}</option>
            </select>
          </div>
        )}

        {studyDegree?.finished_degree === "Yes" && (
          <div
            style={{ display: "flex", gap: "25px", flexDirection: "column" }}
          >
            {/* Hochschulabschlusszeugnis */}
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
                className={` ${
                  errors?.study_degrees?.[index]?.finished_certificate
                    ? "invalid-input"
                    : ""
                }`}
                style={{ width: "100%", height: "50px" }}
                id={`study_degrees.${index}.finished_certificate`}
                {...register(`study_degrees.${index}.finished_certificate`, {
                  required: t("REQUIRED_FIELD"),
                })}
                defaultValue={studyDegree?.finished_certificate || ""}
              >
                <option value="">{t("PLEASE_SELECT")}</option>
                <option value="Yes">{t("YES")}</option>
                <option value="No">{t("NO")}</option>
              </select>
            </div>

            {/* Leistungen anerkannt */}
          </div>
        )}

        {/* If degree NOT finished */}
        {studyDegree?.finished_degree === "No" && (
          <div
            style={{ display: "flex", gap: "25px", flexDirection: "column" }}
          >
            {/* Abschlussarbeit */}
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
                className={` ${
                  errors?.study_degrees?.[index]?.finished_thesis
                    ? "invalid-input"
                    : ""
                }`}
                style={{ width: "100%", height: "50px" }}
                id={`study_degrees.${index}.finished_thesis`}
                {...register(`study_degrees.${index}.finished_thesis`, {
                  required: t("REQUIRED_FIELD"),
                })}
                defaultValue={studyDegree?.finished_thesis || ""}
              >
                <option value="" disabled hidden>
                  {t("PLEASE_SELECT")}
                </option>
                <option value="Yes">{t("YES")}</option>
                <option value="No">{t("NO")}</option>
              </select>
            </div>
          </div>
          )}
          {isECTS && studyDegree?.finished_degree === "No" && (
          <div>
            <div className="form-group">
              <label htmlFor={`study_degrees.${index}.credits`}>
                <img
                  src={Arrow}
                  style={{ width: "20px", height: "15px" }}
                  alt="arrow"
                />{" "}
                {t("HOW_MANY_ECTS")}{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
              </label>
              <input
                className={` ${
                  errors?.study_degrees?.[index]?.credits ? "invalid-input" : ""
                }`}
                type="number"
                onKeyDown={(e) => {
                  if (["e", "E", "+", "-"].includes(e.key)) {
                    e.preventDefault();
                  }
                }}
                onInput={(e) =>
                  (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
                }
                id={`study_degrees.${index}.credits`}
                {...register(`study_degrees.${index}.credits`, {
                  required: t("REQUIRED_FIELD"),
                })}
                placeholder="ECTS Credits"
                style={{ width: "100%", height: "50px" }}
              />
            </div>
          </div>
        )}

        {!isECTS && studyDegree?.finished_degree === "No" && (
          <div className="form-group">
            <label htmlFor={`study_degrees.${index}.credits_non_ects`}>
              <img
                src={Arrow}
                style={{ width: "20px", height: "15px" }}
                alt="arrow"
              />{" "}
              {t("HOW_MANY_CREDITS")}{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
            </label>
            <input
              className={` ${
                errors?.study_degrees?.[index]?.credits_non_ects
                  ? "invalid-input"
                  : ""
              }`}
              type="number"
              onKeyDown={(e) => {
                if (["e", "E", "+", "-"].includes(e.key)) {
                  e.preventDefault();
                }
              }}
              onInput={(e) =>
                (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
              }
              id={`study_degrees.${index}.credits_non_ects`}
              {...register(`study_degrees.${index}.credits_non_ects`, {
                required: t("REQUIRED_FIELD"),
              })}
              placeholder="Credits"
              style={{ width: "100%", height: "50px" }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default StudyData;
