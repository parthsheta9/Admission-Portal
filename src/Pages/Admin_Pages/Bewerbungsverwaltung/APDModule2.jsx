import React from "react";
import { useFormContext } from "react-hook-form";
import { useCountryData } from "../../../contexts/CountryData";

const APDModule2 = ({ index }) => {
  const { register } = useFormContext();
  const base = `study_degrees.${index}`;
  const { mappedCountryOptions, countryList, isLoading, isError } =
    useCountryData();
  return (
    <>
      <select
        className="admin-input-userdata"
        id="degreeType"
        {...register(`${base}.type_admin`)}
      >
        <option value="Bachelor">Bachelor</option>
        <option value="Other">Other</option>
      </select>
      <input




        className="admin-input-userdata"
        type="text"
        name="degreeProgramName"
        placeholder="Name of the degree Programm"
        {...register(`${base}.name_admin`)}
      />
      <input
        className="admin-input-userdata"
        type="text"
        id="collegeName"
        {...register(`${base}.university_id_admin`)}
        placeholder="Name of College or University"
      />

      <input
        className="admin-input-userdata"
        type="text"
        id="collegePlace"
        {...register(`${base}.university_city_admin`)}
        placeholder="Place of the College or University"
      />
      <input
        className="admin-input-userdata"
        type="number"
        id="collegePlace"
        {...register(`${base}.matriculation_number_admin`)}
        placeholder="Matriculation Nummer"
      />
      <select
        className="admin-input-userdata"
        id="collegeType"
        {...register(`${base}.university_type_admin`)}
        placeholder="Select"
      >
        <option value="University / Technical College">
          University / Technical College
        </option>
        <option value="universityAppliedScience">
          University of Applied Science
        </option>
        <option value="other">Other</option>
      </select>
      <select
        className="admin-input-userdata"
        id="collegeCountry"
        {...register(`${base}.university_country_id_admin`)}
      >
        {mappedCountryOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {option.country_name}
          </option>
        ))}
      </select>
    </>
  );
};

export default APDModule2;
