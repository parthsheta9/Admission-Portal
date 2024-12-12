import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import "./ProfileBearbeiten.css";
import { useTranslation } from "react-i18next";

const PersonalData = ({ isReadOnly, sec_heading }) => {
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
        <p className="sec-header">{sec_heading} </p>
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
            readOnly={isReadOnly}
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
            readOnly={isReadOnly}
          />

          <label htmlFor="gender">{t("GENDER")}:</label>
          <select
            className="input"
            id="gender"
            placeholder="Select the Gender"
            {...register("gender", {
              required: {},
            })}
            disabled={isReadOnly}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Diverse</option>
            <option value="other">Not Specified</option>
          </select>

          <label htmlFor="date_of_birth">{t("BIRTHDATE")}</label>
          <input
            className="input-design"
            type="date"
            id="date_of_birth"
            {...register("date_of_birth")}
            readOnly={isReadOnly}
          />

          <label>{t("BIRTHCOUNTRY")}</label>
          <select
            className="input"
            type="text"
            id="country_of_birth"
            {...register("country_of_birth")}
            disabled={isReadOnly}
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
            id="city_of_birth"
            {...register("city_of_birth")}
            placeholder="Place of Birth"
            readOnly={isReadOnly}
          />

          <label htmlFor="nationality">{t("CITIZENSHIP")}</label>
          <select
            className="input"
            type="text"
            id="nationality"
            {...register("nationality")}
            placeholder="Nationality"
            disabled={isReadOnly}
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

          <label htmlFor="address">{t("STREET_AND_HOUSENUMBER")}</label>
          <input
            className="input-design"
            type="text"
            id="address"
            placeholder="Street and Number"
            {...register("address")}
            readOnly={isReadOnly}
          />

          <label htmlFor="addition_to_address">{t("ADDRESS")}</label>
          <input
            className="input-design"
            type="text"
            id="addition_to_address"
            placeholder="Addition to address (c/o, apartment number, etc.)"
            {...register("addition_to_address")}
            readOnly={isReadOnly}
          />

          <label>{t("COUNTRY")}</label>
          <select
            type="text"
            className="input"
            id="address_country"
            {...register("address_country")}
            placeholder="Country of Birth"
            disabled={isReadOnly}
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

          <label htmlFor="postal_code">{t("PINCODE")}</label>
          <input
            className="input-design"
            type="text"
            id="postal_code"
            placeholder="Postal code"
            {...register("postal_code")}
            readOnly={isReadOnly}
          />

          <label htmlFor="city">{t("PLACE")}</label>
          <input
            className="input-design"
            type="text"
            id="city"
            {...register("city")}
            placeholder="City"
            readOnly={isReadOnly}
          />

          <label htmlFor="phoneNumber">{t("PHONE_NUMBER")}</label>
          <input
            className="input-design"
            type="tel"
            id="telephone"
            placeholder="Telephone / mobile number"
            {...register("telephone")}
            readOnly={isReadOnly}
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalData;
