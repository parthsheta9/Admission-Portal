import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import "./ProfileBearbeiten.css";

const PersonalData = () => {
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
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form className="profile-form">
        <p className="sec-header">Personal Data</p>
        <div class="subtle-line"></div>
        <div className="form-group">
          <label htmlFor="lastName">
            Last Name according to Identity card or passport:
          </label>
          <input
            className="input-design"
            type="text"
            id="lastName"
            placeholder="Meyer"
            {...register("lastname", {
              required: {},
            })}
          />

          <label htmlFor="firstName">
            First Name according to Identity card or passport:
          </label>
          <input
            className="input-design"
            type="text"
            id="firstName"
            placeholder="Dom"
            {...register("firstname", {
              required: {},
            })}
          />

          <label htmlFor="gender">Gender:</label>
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

          <label htmlFor="dateOfBirth">Date of Birth:</label>
          <input
            className="input-design"
            type="date"
            id="dateOfBirth"
            {...register("dateOfBirth")}
          />

          <label>Country of Birth:</label>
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

          <label htmlFor="placeOfBirth">Place of Birth:</label>
          <input
            className="input-design"
            type="text"
            id="placeOfBirth"
            {...register("placeOfBirth")}
            placeholder="Place of Birth"
          />

          <label htmlFor="nationality">Nationality</label>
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

          <label htmlFor="streetAndNumber">Street and Number:</label>
          <input
            className="input-design"
            type="text"
            id="streetAndNumber"
            placeholder="Street and Number"
            {...register("streetAndNumber")}
          />

          <label htmlFor="addressAddition">Addition to Address:</label>
          <input
            className="input-design"
            type="text"
            id="addressAddition"
            placeholder="Addition to address (c/o, apartment number, etc.)"
            {...register("addressAddition")}
          />

          <label>Country</label>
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

          <label htmlFor="postalCode">Postal Code:</label>
          <input
            className="input-design"
            type="text"
            id="postalCode"
            placeholder="Postal code"
            {...register("postalCode")}
          />

          <label htmlFor="city">City:</label>
          <input
            className="input-design"
            type="text"
            id="city"
            {...register("city")}
            placeholder="City"
          />

          <label htmlFor="phoneNumber">Telephone / Mobile Number:</label>
          <input
            className="input-design"
            type="tel"
            id="phoneNumber"
            placeholder="Telephone / mobile number"
            {...register("phoneNumber")}
          />
        </div>
      </form>
    </div>
  );
};

export default PersonalData;
