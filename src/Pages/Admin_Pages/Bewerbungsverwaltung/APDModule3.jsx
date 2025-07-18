import React from "react";
import { useFormContext } from "react-hook-form";
import { useCountryData } from "../../../contexts/CountryData";

const APDModule3 = () => {
  const { register } = useFormContext();
  const { mappedCountryOptions, countryList, isLoading, isError } =
    useCountryData();
  return (
    <>
      <select
        className="admin-input-userdata"
        id="degreeType"
        {...register("qualification_country_id_admin")}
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
        name="degreeProgramName"
        placeholder="Place of Acquisition"
        {...register("qualification_city_admin")}
      />
      <select
        className="admin-input-userdata"
        id="degreeType"
        {...register("qualification_type_admin")}
      >
        <option value="General University Entrance Qualification">
          General University Entrance Qualification
        </option>
      </select>
      <input
        className="admin-input-userdata"
        type="number"
        {...register("qualification_date_admin")}
        placeholder="Datum"
      />
    </>
  );
};

export default APDModule3;
