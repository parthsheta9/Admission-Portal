import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import { useCountryData } from "../../../contexts/CountryData";

const CertificateData = ({ isReadOnly, adminMode = false }) => {
  const {
    register,
    trigger,
    formState: { errors },
    clearErrors,
  } = useFormContext();
  const { t } = useTranslation();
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
          {""}
          {""} {t("SECONDARY_SCHOOL_CERTIFICATE")}
        </p>
        <div className="subtle-line"></div>
        <div className="form-group">
          <label htmlFor="qualification_country">
            {t("QUALIFICATION_COUNTRY")}:{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <select
            style={{ color: adminMode ? "black" : "" }}
            className={`input ${
              errors.qualification_country_id ? "invalid-input" : ""
            }`}
            id="qualification_country"
            {...register("qualification_country_id", {
              required: t("QUALIFICATION_COUNTRY") + " " + t("IS_REQUIRED_ERROR"),
              onChange: () => clearErrors("qualification_country_id"),
            })}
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
            className={`input-design ${
              errors.qualification_city ? "invalid-input" : ""
            }`}
            type="text"
            id="qualification_city"
            {...register("qualification_city", {
              required: t("ACQUISITION_PLACE") + " " + t("IS_REQUIRED_ERROR"),
              onChange: () => clearErrors("qualification_city"),
            })}
            placeholder={t("ACQUISITION_PLACE")}
            readOnly={isReadOnly}
          ></input>

          <label htmlFor="qualification_type">
            {t("TYPE_CERTIFICATE")}:{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <select
            style={{ color: adminMode ? "black" : "" }}
            className={`input ${
              errors.qualification_type ? "invalid-input" : ""
            }`}
            id="qualification_type"
            {...register("qualification_type", {
              required: t("TYPE_CERTIFICATE") + " " + t("IS_REQUIRED_ERROR"),
              onChange: () => clearErrors("qualification_type"),
            })}
            disabled={isReadOnly}
          >
            <option value="" disabled hidden>
              {t("PLEASE_SELECT")}
            </option>

            <option value="General University Entrance Qualification">
              {t("GENERAL_UNI")}
            </option>
            <option value="2"> {t("SUBJECT_RELATED_UNI")}</option>
            <option value="3"> {t("UNI_OF_APPLIED")}</option>
            <option value="4"> {t("OTHER_QUALIFICATION")}</option>
          </select>

          <label htmlFor="qualification_date">
            {t("DATE_OF_AWARD")}:{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <input
            className={`input-design ${
              errors.qualification_date ? "invalid-input" : ""
            }`}
            type="text"
            id="qualification_date"
            disabled={isReadOnly}
            onKeyDown={(e) => {
              if (["e", "E", "+", "-"].includes(e.key)) e.preventDefault();
            }}
            style={adminMode ? { backgroundColor: "#EEEEEE" } : {}}
            {...register("qualification_date", {
              onChange: (e) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, "");
                trigger("qualification_date");
              },
              validate: (value) => {
                if (!value) return t("ENTER_VALID_YEAR");
                if (!/^\d{4}$/.test(value)) return t("ENTER_VALID_YEAR");
                const year = Number(value);
                if (year < 1950) return t("YEAR_TO_LOW");
                const current = new Date().getFullYear();
                if (year > current) return t("YEAR_TO_HIGH");
                return true;
              },
            })}
            placeholder={t("DATE_OF_AWARD")}
          />

          {errors?.qualification_date && (
            <p style={{ color: "red" }}>{errors.qualification_date.message}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CertificateData;
