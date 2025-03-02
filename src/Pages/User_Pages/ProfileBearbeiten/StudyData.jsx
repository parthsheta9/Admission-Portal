import React from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useCountryData } from "../../../contexts/CountryData";

const StudyData = ({ index }) => {
  const { register, control, watch } = useFormContext();
  const { t } = useTranslation();

  // Use useWatch to get current values of this study degree
  const studyDegree = useWatch({ name: `study_degrees.${index}`, control });
  const universityCountryId = watch(
    `study_degrees.${index}.university_country_id`
  );
  const { countryList } = useCountryData();

  // Find the selected country based on its id
  const selectedCountry = countryList?.find(
    (country) => country.id === universityCountryId
  );
  // Determine if the selected country is part of the ECTS system (true means inside Europe)
  const isECTS = false;

  // selectedCountry?.ects_country;

  // Use default values if undefined
  const finishedDegree = studyDegree?.finished_degree || "Yes"; // default "Yes"

  return (
    <div className="centerAll">
      <div className="profile-form">
        <p
          style={{ fontWeight: "bold", marginBottom: "10px", fontSize: "35px" }}
        >
          {t("PROGRESS_STUDY")}
        </p>
        <div className="form-group">
          <label
            htmlFor={`study_degrees.${index}.finished_degree`}
            style={{ fontSize: "22px" }}
          >
            {t("COURSE_COMPLETION")}
          </label>
          <select
            style={{ width: "100%", height: "50px" }}
            id={`study_degrees.${index}.finished_degree`}
            {...register(`study_degrees.${index}.finished_degree`)}
            defaultValue={finishedDegree}
          >
            <option value="" disabled hidden>
              {t("PLEASE_SELECT")}
            </option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        {finishedDegree === "No" && (
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div className="form-group">
              <label
                htmlFor={`study_degrees.${index}.credits`}
                style={{ fontSize: "22px" }}
              >
                <img
                  src="http://134.76.17.234/img/arrow.png"
                  style={{ width: "20px", height: "15px" }}
                  alt="arrow"
                />{" "}
                {t("HOW_MANY_CREDIT")}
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
                id={`study_degrees.${index}.credits`}
                {...register(`study_degrees.${index}.credits`)}
                placeholder="Credits"
                style={{ width: "100%", height: "50px" }}
              />
            </div>
            <div className="form-group">
              <label
                htmlFor={`study_degrees.${index}.finished_thesis`}
                style={{ fontSize: "22px" }}
              >
                <img
                  src="http://134.76.17.234/img/arrow.png"
                  style={{ width: "20px", height: "15px" }}
                  alt="arrow"
                />{" "}
                {t("BACHELOR_COMPLETION")}
              </label>
              <select
                style={{ width: "100%", height: "50px" }}
                id={`study_degrees.${index}.finished_thesis`}
                {...register(`study_degrees.${index}.finished_thesis`)}
                defaultValue={studyDegree?.finished_thesis || "Yes"}
              >
                <option value="" disabled hidden>
                  {t("PLEASE_SELECT")}
                </option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </div>
        )}
        {universityCountryId && isECTS === false && (
          <div className="form-group">
            <label
              htmlFor={`study_degrees.${index}.maximum_credits`}
              style={{ fontSize: "22px" }}
            >
              {t("HOW_MANY_CREDITS_NEEDED")}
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
              id={`study_degrees.${index}.maximum_credits`}
              {...register(`study_degrees.${index}.maximum_credits`)}
              placeholder="Maximum Credits"
              style={{ width: "100%", height: "50px" }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default StudyData;
