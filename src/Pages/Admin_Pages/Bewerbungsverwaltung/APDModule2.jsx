import React from "react";
import { useFormContext } from "react-hook-form";
import { useCountryData } from "../../../contexts/CountryData";
import { useUniversityData } from "../../../contexts/UniversityData";

const APDModule2 = ({ index, showMatriculation }) => {
  const { register, watch } = useFormContext();
  const base = `study_degrees.${index}`;
  const { universityList } = useUniversityData();
  const { mappedCountryOptions, countryList, isLoading, isError } =
    useCountryData();
  const currentUniId = watch(`${base}.university_id_admin`);
  const universityName =
    universityList?.find((u) => u.id === currentUniId)?.name || currentUniId;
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
      <input
        className="admin-input-userdata"
        type="text"
        id="collegeName"
        value={universityName}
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
      {showMatriculation && (
        <input
          className="admin-input-userdata"
          type="number"
          {...register(`${base}.matriculation_number_admin`)}
          placeholder="Matriculation Nummer"
        />
      )}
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
    </>
  );
};

export default APDModule2;
