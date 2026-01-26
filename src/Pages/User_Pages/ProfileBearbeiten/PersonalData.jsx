import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import "./ProfileBearbeiten.css";
import { useTranslation } from "react-i18next";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import { useCountryData } from "../../../contexts/CountryData";

const PersonalData = ({
  isReadOnly,
  sec_heading,
  country_of_birth_id,
  nationality_id,
  address_country_id,
  selectiveHeading,
  isLocked,
  adminMode = false,
}) => {
  const { t, i18n } = useTranslation();

  const {
    register,
    setValue,
    formState: { errors },
    clearErrors,
  } = useFormContext();
  const { mappedCountryOptions, countryList, isLoading, isError } =
    useCountryData();

  useEffect(() => {
    // Initialize country values if IDs are provided and countryList is available
    if (countryList?.length > 0) {
      if (country_of_birth_id) {
        const birthCountry = countryList.find(
          (country) => country.id === country_of_birth_id,
        );
        if (birthCountry) {
          setValue("country_of_birth_id", birthCountry.id);
        }
      }

      if (nationality_id) {
        const nationalityCountry = countryList.find(
          (country) => country.id === nationality_id,
        );
        if (nationalityCountry) {
          setValue("nationality_id", nationalityCountry.id);
        }
      }

      if (address_country_id) {
        const addressCountry = countryList.find(
          (country) => country.id === address_country_id,
        );
        if (addressCountry) {
          setValue("address_country_id", addressCountry.id);
        }
      }
    }
  }, [
    mappedCountryOptions,
    countryList,
    country_of_birth_id,
    nationality_id,
    address_country_id,
    setValue,
  ]);

  if (isError) {
    return <div>There is an Error</div>;
  }

  return (
    <div className="centerAll">
      <div className="profile-form">
        {selectiveHeading && (
          <div>
            <b style={{ fontSize: "35px" }} className="sec-header">
              {t("PROFILE_INFO_HEAD")}
            </b>
            <div className="subtle-line"></div>
            <p style={{ margin: "10px 0px 30px 0px", fontSize: "22px" }}>
              {t("PROFILE_INFO")}
            </p>
            {isLocked && (
              <p
                style={{
                  margin: "10px 0px 30px 0px",
                  fontSize: "22px",
                  color: "red",
                }}
              >
                {t("PROFILE_INFO_LOCKED")}
              </p>
            )}
          </div>
        )}

        <p style={{ fontSize: "35px" }} className="sec-header">
          {sec_heading}{" "}
        </p>
        <span style={{ color: "red", fontSize: "25px" }}>
          * {t("MANDATORY_FIELD")}
        </span>
        <div className="subtle-line"></div>
        <div className="form-group">
          <label htmlFor="lastname">
            {t("LASTNAME")}:{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <input
            className={`input-design ${errors.lastname ? "invalid-input" : ""}`}
            type="text"
            id="lastname"
            placeholder={t("LASTNAME")}
            {...register("lastname", {
              required: !adminMode
                ? t("LASTNAME") + " " + t("IS_REQUIRED_ERROR")
                : false,
              onChange: () => clearErrors("lastname"),
            })}
            readOnly={isReadOnly}
          />
          <label htmlFor="firstname">
            {t("FIRSTNAME")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <input
            className={`input-design ${
              errors.firstname ? "invalid-input" : ""
            }`}
            type="text"
            id="firstname"
            placeholder={t("FIRSTNAME")}
            {...register("firstname", {
              required: !adminMode
                ? t("FIRSTNAME") + " " + t("IS_REQUIRED_ERROR")
                : false,
              onChange: () => clearErrors("firstname"),
            })}
            readOnly={isReadOnly}
          />
          <label htmlFor="gender">
            {t("GENDER")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <select
            className={`input ${errors.gender ? "invalid-input" : ""}`}
            id="gender"
            {...register("gender", {
              required: !adminMode
                ? t("GENDER") + " " + t("IS_REQUIRED_ERROR")
                : false,
              onChange: () => clearErrors("gender"),
            })}
            style={{ color: adminMode ? "black" : "" }}
            disabled={isReadOnly}
          >
            <option value="" disabled hidden>
              {t("PLEASE_SELECT")}
            </option>
            <option value="M">{t("MALE")}</option>
            <option value="W">{t("FEMALE")}</option>
            <option value="U">{t("UNDEFINED_GENDER")}</option>
          </select>
          <label htmlFor="birthdate">
            {t("BIRTHDATE")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <input
            className={`input-design ${
              errors.birthdate ? "invalid-input" : ""
            }`}
            type="date"
            id="birthdate"
            placeholder={t("BIRTHDATE")}
            {...register("birthdate", {
              required: !adminMode
                ? t("BIRTHDATE") + " " + t("IS_REQUIRED_ERROR")
                : false,
              onChange: () => clearErrors("birthdate"),
            })}
            readOnly={isReadOnly}
          />
          <label>
            {t("BIRTHCOUNTRY")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <select
            className={`input ${
              errors.country_of_birth_id ? "invalid-input" : ""
            }`}
            id="country_of_birth_id"
            {...register("country_of_birth_id", {
              required: !adminMode
                ? t("BIRTHCOUNTRY") + " " + t("IS_REQUIRED_ERROR")
                : false,
              onChange: () => clearErrors("country_of_birth_id"),
            })}
            style={{ color: adminMode ? "black" : "" }}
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
          <label htmlFor="city_of_birth">
            {t("BIRTHPLACE")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <input
            className={`input-design ${
              errors.city_of_birth ? "invalid-input" : ""
            }`}
            type="text"
            id="city_of_birth"
            {...register("city_of_birth", {
              required: !adminMode
                ? t("BIRTHPLACE") + " " + t("IS_REQUIRED_ERROR")
                : false,
              onChange: () => clearErrors("city_of_birth"),
            })}
            placeholder={t("BIRTHPLACE")}
            readOnly={isReadOnly}
          />
          <label htmlFor="nationality_id">
            {t("CITIZENSHIP")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <select
            className={`input ${errors.nationality_id ? "invalid-input" : ""}`}
            id="nationality_id"
            style={{ color: adminMode ? "black" : "" }}
            {...register("nationality_id", {
              required: !adminMode
                ? t("CITIZENSHIP") + " " + t("IS_REQUIRED_ERROR")
                : false,
              onChange: () => clearErrors("nationality_id"),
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
          <label htmlFor="address">
            {t("STREET_AND_HOUSENUMBER")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <input
            className={`input-design ${errors.address ? "invalid-input" : ""}`}
            type="text"
            id="address"
            placeholder={t("STREET_AND_HOUSENUMBER")}
            {...register("address", {
              required: !adminMode
                ? t("STREET_AND_HOUSENUMBER") + " " + t("IS_REQUIRED_ERROR")
                : false,
              onChange: () => clearErrors("address"),
            })}
            readOnly={isReadOnly}
          />
          <label htmlFor="addition_to_address">{t("ADDRESS")} : </label>
          <input
            className={`input-design ${
              errors.addition_to_address ? "invalid-input" : ""
            }`}
            type="text"
            id="addition_to_address"
            placeholder={t("ADDRESS")}
            {...register("addition_to_address")}
            readOnly={isReadOnly}
          />
          <label>
            {t("COUNTRY")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <select
            className={`input ${
              errors.address_country_id ? "invalid-input" : ""
            }`}
            style={{ color: adminMode ? "black" : "" }}
            id="address_country_id"
            {...register("address_country_id", {
              required: !adminMode
                ? t("COUNTRY") + " " + t("IS_REQUIRED_ERROR")
                : false,
              onChange: () => clearErrors("address_country_id"),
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
          <label htmlFor="postal_code">
            {t("PINCODE")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <input
            className={`input-design ${
              errors.postal_code ? "invalid-input" : ""
            }`}
            type="text"
            id="postal_code"
            placeholder={t("PINCODE")}
            {...register("postal_code", {
              required: !adminMode
                ? t("PINCODE") + " " + t("IS_REQUIRED_ERROR")
                : false,
              onChange: () => clearErrors("postal_code"),
            })}
            readOnly={isReadOnly}
          />
          <label htmlFor="city">
            {t("PLACE")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <input
            className={`input-design ${errors.city ? "invalid-input" : ""}`}
            type="text"
            id="city"
            {...register("city", {
              required: !adminMode
                ? t("PLACE") + " " + t("IS_REQUIRED_ERROR")
                : false,
              onChange: () => clearErrors("city"),
            })}
            placeholder={t("PLACE")}
            readOnly={isReadOnly}
          />
          <label htmlFor="telephone">{t("PHONE_NUMBER")} : </label>
          <input
            className={`input-design ${
              errors.telephone ? "invalid-input" : ""
            }`}
            type="number"
            id="telephone"
            placeholder={t("PHONE_NUMBER")}
            {...register("telephone")}
            readOnly={isReadOnly}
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
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalData;
