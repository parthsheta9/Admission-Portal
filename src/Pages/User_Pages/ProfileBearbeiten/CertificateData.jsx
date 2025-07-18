import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import { useCountryData } from "../../../contexts/CountryData";

const CertificateData = ({ isReadOnly }) => {
  const { register, setValue, formState } = useFormContext(); // Access formState directly
  const { t, i18n } = useTranslation();

  const { mappedCountryOptions, countryList, isLoading, isError } =
    useCountryData();

  if (isLoading) {
  }

  if (isError) {
    return <div>There is an Error</div>;
  }

  return (
    <div className="centerAll">
      <div className="profile-form">
        <p className="sec-header">
          2. {""}
          {""} {t("SECONDARY_SCHOOL_CERTIFICATE")}
        </p>
        <div className="subtle-line"></div>
        <div className="form-group">
          <label htmlFor="qualification_country">
            {t("COUNTRY")}:{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <select
            type="text"
            className="input"
            id="qualification_country"
            {...register("qualification_country_id")}
            placeholder="Country"
            disabled={isReadOnly}
          >
            <option value="" disabled hidden>
              {t("PLEASE_SELECT")}
            </option>
            {mappedCountryOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.country_name}
              </option>
            ))}
          </select>

          <label htmlFor="qualification_city">
            {t("ACQUISITION_PLACE")}:{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <input
            type="text"
            id="qualification_city"
            {...register("qualification_city")}
            placeholder={t("ACQUISITION_PLACE")}
            readOnly={isReadOnly}
          ></input>

          <label htmlFor="qualification_type">
            {t("TYPE_CERTIFICATE")}:{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <select
            id="qualification_type"
            {...register("qualification_type")}
            placeholder={t("TYPE_CERTIFICATE")}
            disabled={isReadOnly}
          >
            <option value="" disabled>
              {t("PLEASE_SELECT")}
            </option>

            <option value="General University Entrance Qualification">
              {t("GENERAL_UNI")}
            </option>
            <option value="2"> {t("SUBJECT_RELATED_UNI")}</option>
            <option value="3"> {t("UNI_OF_APPLIED")}</option>
            <option value="4"> {t("OTHER")}</option>
          </select>

          <label htmlFor="qualification_date">
            {t("DATE_OF_AWARD")}:{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <input
            type="number"
            id="qualification_date"
            disabled={isReadOnly}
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
        </div>
      </div>
    </div>
  );
};

export default CertificateData;
