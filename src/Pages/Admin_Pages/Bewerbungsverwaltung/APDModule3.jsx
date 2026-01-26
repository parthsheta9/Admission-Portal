import React from "react";
import { useFormContext } from "react-hook-form";
import { useCountryData } from "../../../contexts/CountryData";
import { useTranslation } from "react-i18next";

const APDModule3 = () => {
  const { register } = useFormContext();
  const { mappedCountryOptions, countryList, isLoading, isError } =
    useCountryData();
  const { t } = useTranslation();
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
        <option value="" disabled hidden>
          {t("PLEASE_SELECT")}
        </option>

        <option value="General University Entrance Qualification">
          {t("GENERAL_UNI")}
        </option>
        <option value="2"> {t("SUBJECT_RELATED_UNI")}</option>
        <option value="3"> {t("UNI_OF_APPLIED")}</option>
        <option value="4"> {t("OTHER")}</option>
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
