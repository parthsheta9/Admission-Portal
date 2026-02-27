import React, { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { useCountryData } from "../../../contexts/CountryData";

const APDModule5 = ({ index }) => {
  const { register, control, setValue } = useFormContext();
  const { countryList } = useCountryData();

  const studyDegree = useWatch({
    name: `study_degrees_admin.${index}`,
    control,
  });
  const base = `study_degrees_admin.${index}`;

  // Logic to match StudyData's context
  const universityCountryId = studyDegree?.university_country_id;
  const selectedCountry = countryList?.find(
    (country) => String(country.id) === String(universityCountryId),
  );
  const isECTS = selectedCountry?.ects_country ?? false;

  const creditsKey = isECTS ? "credits" : "credits_non_ects";

  const finishedDegreeValue =
    studyDegree?.finished_degree === true
      ? "Yes"
      : studyDegree?.finished_degree === false
        ? "No"
        : studyDegree?.finished_degree;

  useEffect(() => {
    if (studyDegree?.finished_degree === true)
      setValue(`${base}.finished_degree`, "Yes");
    else if (studyDegree?.finished_degree === false)
      setValue(`${base}.finished_degree`, "No");

    if (studyDegree?.finished_thesis === true)
      setValue(`${base}.finished_thesis`, "Yes");
    else if (studyDegree?.finished_thesis === false)
      setValue(`${base}.finished_thesis`, "No");

    if (studyDegree?.finished_certificate === true)
      setValue(`${base}.finished_certificate`, "Yes");
    else if (studyDegree?.finished_certificate === false)
      setValue(`${base}.finished_certificate`, "No");
  }, [base, setValue, studyDegree]);

  useEffect(() => {
    if (isECTS) {
      setValue(`${base}.maximum_credits`, null);
    }
  }, [isECTS, base, setValue]);

  useEffect(() => {
    if (studyDegree?.finished_degree === "Yes") {
      setValue(`${base}.credits`, null);
      setValue(`${base}.credits_non_ects`, null);
      setValue(`${base}.finished_thesis`, null);
    } else if (studyDegree?.finished_degree === "No") {
      setValue(`${base}.finished_certificate`, null);
    }
  }, [studyDegree?.finished_degree, base, setValue]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "55px",
        marginBottom: "60px",
      }}
    >
      {universityCountryId && isECTS === false && (
        <input
          className="admin-input-userdata"
          type="number"
          placeholder="Maximum credits"
          {...register(`${base}.maximum_credits`)}
          style={{ height: "50px" }}
        />
      )}

      <select
        className="admin-input-userdata"
        {...register(`${base}.finished_degree`)}
        style={{ height: "50px" }}
      >
        <option value="">Bitte wählen</option>
        <option value="Yes">Ja</option>
        <option value="No">Nein</option>
      </select>

      {finishedDegreeValue === "Yes" && (
        <select
          className="admin-input-userdata"
          {...register(`${base}.finished_certificate`)}
          style={{ height: "50px" }}
        >
          <option value="">Bitte wählen</option>
          <option value="Yes">Ja</option>
          <option value="No">Nein</option>
        </select>
      )}

      {finishedDegreeValue === "No" && (
        <>
          <select
            className="admin-input-userdata"
            {...register(`${base}.finished_thesis`)}
            style={{ height: "50px" }}
          >
            <option value="">Bitte wählen</option>
            <option value="Yes">Ja</option>
            <option value="No">Nein</option>
          </select>

          <input
            className="admin-input-userdata"
            type="number"
            placeholder={
              isECTS
                ? "bereits erworbene ECTS Credits"
                : "bereits erworbene Credits"
            }
            {...register(`${base}.${creditsKey}`)}
            style={{ height: "50px" }}
          />
        </>
      )}
    </div>
  );
};

export default APDModule5;
