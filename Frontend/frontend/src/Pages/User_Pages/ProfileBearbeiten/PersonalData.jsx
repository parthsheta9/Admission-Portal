import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import "./ProfileBearbeiten.css";
import { useTranslation } from "react-i18next";

const PersonalData = () => {
  const { t, i18n } = useTranslation();
  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");
  const [nationality, setNationality] = useState([]);
  const [selectedChoice, setSelectedChoice] = useState("");
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(true);
  const { register } = useFormContext();

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const response = await fetch("API");
        const data = await response.json();
        const response_data = await fetch("API");
        const Data = await response_data.json();
        setNationality(Data);
        setOptions(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching options:", error);
        setLoading(false);
      }
    };

    fetchOptions();
  }, []);
  return (
    <div className="centerAll">
      <div className="profile-form">
        <p className="sec-header">{t("PERSONAL_DATA")} </p>
        <div class="subtle-line"></div>
        <div className="form-group">
          <label htmlFor="lastName">{t("LASTNAME")}</label>
          <input
            className="input-design"
            type="text"
            id="lastName"
            placeholder="Meyer"
            {...register("lastname", {
              required: {},
            })}
          />

          <label htmlFor="firstName">{t("FIRSTNAME")}</label>
          <input
            className="input-design"
            type="text"
            id="firstName"
            placeholder="Dom"
            {...register("firstname", {
              required: {},
            })}
          />

          <label htmlFor="gender">{t("GENDER")}:</label>
          <select
            className="input"
            id="gender"
            placeholder="Select the Gender"
            {...register("gender", {
              required: {},
            })}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Diverse</option>
            <option value="other">Not Specified</option>
          </select>

          <label htmlFor="dateOfBirth">{t("BIRTHDATE")}</label>
          <input
            className="input-design"
            type="date"
            id="dateOfBirth"
            {...register("dateOfBirth")}
          />

          <label>{t("BIRTHCOUNTRY")}</label>
          <select
            className="input"
            type="text"
            id="countryOfBirth"
            {...register("countryOfBirth")}
            placeholder="Country of Birth"
          >
            <option value="" disabled>
              Please select your Country of Birth
            </option>
            {options.map((option) => (
              <option key={option.id} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {selectedOption && <p>Selected option: {selectedOption}</p>}

          <label htmlFor="placeOfBirth">{t("BIRTHPLACE")}</label>
          <input
            className="input-design"
            type="text"
            id="placeOfBirth"
            {...register("placeOfBirth")}
            placeholder="Place of Birth"
          />

          <label htmlFor="nationality">{t("CITIZENSHIP")}</label>
          <select
            className="input"
            type="text"
            id="nationality"
            {...register("nationality")}
            placeholder="Nationality"
          >
            <option value="" disabled>
              Please select your nationality
            </option>
            {nationality.map((option) => (
              <option key={option.id} value={option.value}>
                {option.value}
              </option>
            ))}
          </select>
          {selectedChoice && <p>Selected {selectedChoice}</p>}

          <label htmlFor="streetAndNumber">{t("STREET_AND_HOUSENUMBER")}</label>
          <input
            className="input-design"
            type="text"
            id="streetAndNumber"
            placeholder="Street and Number"
            {...register("streetAndNumber")}
          />

          <label htmlFor="addressAddition">{t("ADDRESS")}</label>
          <input
            className="input-design"
            type="text"
            id="addressAddition"
            placeholder="Addition to address (c/o, apartment number, etc.)"
            {...register("addressAddition")}
          />

          <label>{t("COUNTRY")}</label>
          <select
            type="text"
            className="input"
            id="country"
            {...register("country")}
            placeholder="Country of Birth"
          >
            <option value="" disabled>
              Please select your Country
            </option>
            {options.map((option) => (
              <option key={option.id} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {country && <p>country: {country}</p>}

          <label htmlFor="postalCode">{t("PINCODE")}</label>
          <input
            className="input-design"
            type="text"
            id="postalCode"
            placeholder="Postal code"
            {...register("postalCode")}
          />

          <label htmlFor="city">{t("PLACE")}</label>
          <input
            className="input-design"
            type="text"
            id="city"
            {...register("city")}
            placeholder="City"
          />

          <label htmlFor="phoneNumber">{t("PHONE_NUMBER")}</label>
          <input
            className="input-design"
            type="tel"
            id="phoneNumber"
            placeholder="Telephone / mobile number"
            {...register("phoneNumber")}
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalData;
