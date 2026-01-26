import React from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { useCountryData } from "../../../contexts/CountryData";

const APDModule5 = ({ index }) => {
  const { register, control } = useFormContext();
  const { countryList } = useCountryData();

  // We watch the ORIGINAL user data to determine the layout
  const originalDegree = useWatch({ name: `study_degrees.${index}`, control });
  const base = `study_degrees.${index}`;

  // Logic to match StudyData's context
  const universityCountryId = originalDegree?.university_country_id;
  const selectedCountry = countryList?.find(
    (country) => String(country.id) === String(universityCountryId),
  );
  const isECTS = selectedCountry?.ects_country ?? false;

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
          {...register(`${base}.maximum_credits_admin`)}
          style={{ height: "50px" }}
        />
      )}

      <select
        className="admin-input-userdata"
        {...register(`${base}.finished_degree_admin`)}
        style={{ height: "50px" }}
      >
        <option value="">Bitte wählen</option>
        <option value="Yes">Ja</option>
        <option value="No">Nein</option>
      </select>

      {originalDegree?.finished_degree === "Yes" && (
        <select
          className="admin-input-userdata"
          {...register(`${base}.finished_certificate_admin`)}
          style={{ height: "50px" }}
        >
          <option value="">Bitte wählen</option>
          <option value="Yes">Ja</option>
          <option value="No">Nein</option>
        </select>
      )}

      {originalDegree?.finished_degree === "No" && (
        <>
          <select
            className="admin-input-userdata"
            {...register(`${base}.finished_thesis_admin`)}
            style={{ height: "50px" }}
          >
            <option value="">Bitte wählen</option>
            <option value="Yes">Ja</option>
            <option value="No">Nein</option>
          </select>

          <input
            className="admin-input-userdata"
            type="number"
            placeholder={isECTS ? "ECTS Credits" : "Credits"}
            {...register(`${base}.credits_admin`)}
            style={{ height: "50px" }}
          />
        </>
      )}
    </div>
  );
};

export default APDModule5;
