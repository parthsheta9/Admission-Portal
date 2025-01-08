import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import { useCountryData } from "../../../contexts/CountryData";

const CertificateData = ({ qualification_country_id }) => {
  const { register, setValue, formState } = useFormContext(); // Access formState directly
  const { t, i18n } = useTranslation();

  const { mappedCountryOptions, countryList, isLoading, isError } =
    useCountryData();

  if (isLoading) {
    return (
      <div>
        <LoadingAnimation />
      </div>
    );
  }

  if (isError) {
    return <div>There is an Error</div>;
  }

  return (
    <div className="centerAll">
      <div className="profile-form">
        <p className="sec-header">{t("SECONDARY_SCHOOL_CERTIFICATE")}</p>
        <div className="subtle-line"></div>
        <div className="form-group">
          <label htmlFor="qualification_country">
            {t("COUNTRY_CERTIFICATE")}
          </label>
          <select
            type="text"
            className="input"
            id="qualification_country"
            {...register("qualification_country_id")}
            placeholder="Country"
          >
            <option value="" disabled hidden>
              {t("PLEASE_SELECT")}
            </option>
            {mappedCountryOptions.map((option) => (
              <option
                key={option.id}
                value={option.id}
                selected={option.id === qualification_country_id}
              >
                {option.country_name}
              </option>
            ))}
          </select>

          <label htmlFor="qualification_type">{t("TYPE_CERTIFICATE")}:</label>
          <input
            type="text"
            id="qualification_type"
            {...register("qualification_type")}
            placeholder={t("TYPE_CERTIFICATE")}
          />

          <label htmlFor="qualification_date">{t("DATE_OF_AWARD")}:</label>
          <input
            type="number"
            id="qualification_date"
            onKeyDown={(e) => {
              if (
                e.key === "e" ||
                e.key === "E" ||
                e.key === "+" ||
                e.key === "-"
              ) {
                e.preventDefault();
              }
            }}
            onInput={(e) =>
              (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
            }
            {...register("qualification_date", {
              min: {
                value: 1900,
              },
              max: {
                value: new Date().getFullYear(),
                message: "Year cannot be in the future.",
              },
            })}
            placeholder={t("DATE_OF_AWARD")}
            step="1"
          />
          {formState.errors.qualification_date && (
            <>
              <p style={{ color: "red" }}>
                {formState.errors.qualification_date.message}
              </p>
              <div></div>
            </>
          )}

          <label htmlFor="qualification_school">{t("SCHOOL_NAME")}:</label>
          <input
            type="text"
            id="qualification_school"
            {...register("qualification_school")}
            placeholder={t("SCHOOL_NAME")}
          />

          <label htmlFor="qualification_city">{t("ACQUISITION_PLACE")}:</label>
          <input
            type="text"
            id="qualification_city"
            {...register("qualification_city")}
            placeholder={t("ACQUISITION_PLACE")}
          />
        </div>
      </div>
    </div>
  );
};

export default CertificateData;
