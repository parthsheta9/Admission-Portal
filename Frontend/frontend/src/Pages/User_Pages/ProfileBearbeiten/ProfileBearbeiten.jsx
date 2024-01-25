// ProfileBearbeiten.js
import React, { useState, useEffect } from "react";
import "./ProfileBearbeiten.css";
import axios from "axios";

import { useFormContext } from "../../../contexts/ProfileBearbeitenContext";

const ProfileBearbeiten = () => {
  const { formData, handleChange } = useFormContext();
  const [showDegreeOther, setShowDegreeOther] = useState(false);
  const [showCollegeTypeOther, setShowCollegeTypeOther] = useState(false);
  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");
  const [loading, setLoading] = useState(true);
  const [nationality, setNationality] = useState([]);
  const [selectedChoice, setSelectedChoice] = useState("");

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

  const handleChoiceChange = (event) => {
    setSelectedChoice(event.target.value);
  };

  const handleSelectChange = (event) => {
    setSelectedOption(event.target.value);
  };

  const handleDegreeChange = (e) => {
    handleChange(e);
    setShowDegreeOther(e.target.value === "other");
  };

  const handleCollegeTypeChange = (e) => {
    handleChange(e);
    setShowCollegeTypeOther(e.target.value === "other");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("URL", formData);
      console.log("Form submitted successfully:", response.data);
    } catch (error) {
      console.error("Error during form submission:", error);
    }
  };
  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="lastName">Last Name:</label>
      <input
        className="input-design"
        type="text"
        id="lastName"
        name="lastName"
        placeholder="Last Name according to Identity card or passport"
        value={formData.lastName}
        onChange={handleChange}
      />

      <label htmlFor="firstName">First Name:</label>
      <input
        className="input-design"
        type="text"
        id="firstName"
        name="firstName"
        placeholder="First Name according to Identity card or passport"
        value={formData.firstName}
        onChange={handleChange}
      />

      <label htmlFor="gender">Gender:</label>
      <select
        className="input-design"
        id="gender"
        name="gender"
        value={formData.gender}
        onChange={handleChange}
      >
        <option value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </select>

      <label htmlFor="dateOfBirth">Date of Birth:</label>
      <input
        className="input-design"
        type="date"
        id="dateOfBirth"
        name="dateOfBirth"
        value={formData.dateOfBirth}
        onChange={handleChange}
      />
      <div>
        <label>Country of Birth:</label>
        <select
          className="input-design"
          type="text"
          id="countryOfBirth"
          name="countryOfBirth"
          placeholder="Country of Birth"
          value={selectedOption}
          onChange={handleSelectChange}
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
      </div>
      <label htmlFor="countryOfBirth">Country of Birth:</label>
      <input
        className="input-design"
        type="text"
        id="countryOfBirth"
        name="countryOfBirth"
        placeholder="Country of Birth"
        value={formData.countryOfBirth}
        onChange={handleChange}
      />

      <label htmlFor="placeOfBirth">Place of Birth:</label>
      <input
        className="input-design"
        type="text"
        id="placeOfBirth"
        name="placeOfBirth"
        placeholder="Place of Birth"
        value={formData.placeOfBirth}
        onChange={handleChange}
      />
      <div>
        <label htmlFor="nationality">Nationality</label>
        <select
          value={selectedChoice}
          className="input-design"
          type="text"
          id="nationality"
          name="nationality"
          placeholder="Nationality"
          onChange={handleChoiceChange}
        >
          <option value="" disabled>
            Please select your nationality
          </option>
          {nationality.map((option) => (
            <option key={option.id} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {selectedChoice && <p>Selected {selectedChoice}</p>}
      </div>

      <label htmlFor="streetAndNumber">Street and Number:</label>
      <input
        className="input-design"
        type="text"
        id="streetAndNumber"
        name="streetAndNumber"
        placeholder="Street and Number"
        value={formData.streetAndNumber}
        onChange={handleChange}
      />

      <label htmlFor="addressAddition">Addition to Address:</label>
      <input
        className="input-design"
        type="text"
        id="addressAddition"
        name="addressAddition"
        placeholder="Addition to address (c/o, apartment number, etc.)"
        value={formData.addressAddition}
        onChange={handleChange}
      />

      <label htmlFor="country">Country:</label>
      <input
        className="input-design"
        type="text"
        id="country"
        name="country"
        placeholder="Country"
        value={formData.country}
        onChange={handleChange}
      />

      <label htmlFor="postalCode">Postal Code:</label>
      <input
        className="input-design"
        type="text"
        id="postalCode"
        name="postalCode"
        placeholder="Postal code"
        value={formData.postalCode}
        onChange={handleChange}
      />

      <label htmlFor="city">City:</label>
      <input
        className="input-design"
        type="text"
        id="city"
        name="city"
        placeholder="City"
        value={formData.city}
        onChange={handleChange}
      />

      <label htmlFor="phoneNumber">Telephone / Mobile Number:</label>
      <input
        className="input-design"
        type="tel"
        id="phoneNumber"
        name="phoneNumber"
        placeholder="Telephone / mobile number"
        value={formData.phoneNumber}
        onChange={handleChange}
      />

      <label htmlFor="degreeType">Type of Degree:</label>
      <select
        className="input-design"
        id="degreeType"
        name="degreeType"
        value={formData.degreeType}
        onChange={handleDegreeChange}
      >
        <option value="previousBachelor">Previous selection: Bachelor</option>
        <option value="bachelor">Bachelor</option>
        <option value="other">Other</option>
      </select>
      {showDegreeOther && (
        <input
          className="input-design"
          type="text"
          id="degreeOther"
          name="degreeOther"
          placeholder="Specify Degree"
          value={formData.degreeOther}
          onChange={handleChange}
        />
      )}

      <label htmlFor="degreeProgramName">Name of Degree Program:</label>
      <input
        className="input-design"
        type="text"
        id="degreeProgramName"
        name="degreeProgramName"
        placeholder="Name of Degree Program"
        value={formData.degreeProgramName}
        onChange={handleChange}
      />

      <label htmlFor="collegeName">Name of College or University:</label>
      <input
        className="input-design"
        type="text"
        id="collegeName"
        name="collegeName"
        placeholder="Name of College or University"
        value={formData.collegeName}
        onChange={handleChange}
      />

      <label htmlFor="collegePlace">Place of the College or University:</label>
      <input
        className="input-design"
        type="text"
        id="collegePlace"
        name="collegePlace"
        placeholder="Place of the College or University"
        value={formData.collegePlace}
        onChange={handleChange}
      />

      <label htmlFor="collegeType">Type of the College or University:</label>
      <select
        className="input-design"
        id="collegeType"
        name="collegeType"
        value={formData.collegeType}
        onChange={handleCollegeTypeChange}
      >
        <option value="previousUniversity">
          Previous selection: Wissenschaftliche Hochschule (Universität /
          Technische Hochschule)
        </option>
        <option value="universityTechnical">
          University/Technical College
        </option>
        <option value="universityAppliedScience">
          University of Applied Science
        </option>
        <option value="other">Other</option>
      </select>
      {showCollegeTypeOther && (
        <input
          className="input-design"
          type="text"
          id="collegeTypeOther"
          name="collegeTypeOther"
          placeholder="Specify College Type"
          value={formData.collegeTypeOther}
          onChange={handleChange}
        />
      )}

      <label htmlFor="collegeCountry">
        Country of the College or University:
      </label>
      <input
        className="input-design"
        type="text"
        id="collegeCountry"
        name="collegeCountry"
        placeholder="Country of the College or University"
        value={formData.collegeCountry}
        onChange={handleChange}
      />
      <label htmlFor="gradingSystem">Grading System:</label>
      <select
        className="input-design"
        id="gradingSystem"
        name="gradingSystem"
        value={formData.gradingSystem}
        onChange={handleChange}
      >
        <option value="German">German</option>
        <option value="Numerical">Numerical Scale</option>
        <option value="Alphabetic">Alphabetic Scale</option>
      </select>

      <label htmlFor="finalGrade">Final Grade (GPA):</label>
      <input
        className="input-design"
        type="text"
        id="finalGrade"
        name="finalGrade"
        placeholder="Final Grade (GPA)"
        value={formData.finalGrade}
        onChange={handleChange}
      />

      {formData.gradingSystem !== "German" && (
        <>
          <label htmlFor="highestPossibleGrade">Highest Possible Grade:</label>
          <input
            className="input-design"
            type="text"
            id="highestPossibleGrade"
            name="highestPossibleGrade"
            placeholder="Highest Possible Grade"
            value={formData.highestPossibleGrade}
            onChange={handleChange}
          />

          <label htmlFor="lowestPassingGrade">Lowest Passing Grade:</label>
          <input
            className="input-design"
            type="text"
            id="lowestPassingGrade"
            name="lowestPassingGrade"
            placeholder="Lowest Passing Grade"
            value={formData.lowestPassingGrade}
            onChange={handleChange}
          />
        </>
      )}
      <label htmlFor="degreeCompleted">
        Have you achieved all credits necessary for the final degree and do you
        have a university degree certificate?
      </label>
      <select
        className="input-design"
        id="degreeCompleted"
        name="degreeCompleted"
        value={formData.degreeCompleted}
        onChange={handleChange}
      >
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      <label htmlFor="creditsAccomplished">
        How many credits have you already accomplished?
      </label>
      <input
        className="input-design"
        type="number"
        id="creditsAccomplished"
        name="creditsAccomplished"
        placeholder="Number of Credits"
        value={formData.creditsAccomplished}
        onChange={handleChange}
      />

      <label htmlFor="degreeCertificate">
        Do you have a university degree certificate?
      </label>
      <select
        className="input-design"
        id="degreeCertificate"
        name="degreeCertificate"
        value={formData.degreeCertificate}
        onChange={handleChange}
      >
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      <label htmlFor="otherDegrees">
        Do you have other degrees achieved yet?
      </label>
      <select
        className="input-design"
        id="otherDegrees"
        name="otherDegrees"
        value={formData.otherDegrees}
        onChange={handleChange}
      >
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      <label htmlFor="certificateCountry">
        In which country did you acquire your certificate?
      </label>
      <input
        className="input-design"
        type="text"
        id="certificateCountry"
        name="certificateCountry"
        placeholder="Country"
        value={formData.certificateCountry}
        onChange={handleChange}
      />

      <label htmlFor="certificateType">Type of Certificate:</label>
      <input
        className="input-design"
        type="text"
        id="certificateType"
        name="certificateType"
        placeholder="Type of Certificate"
        value={formData.certificateType}
        onChange={handleChange}
      />

      <label htmlFor="awardDate">Date of Award:</label>
      <input
        className="input-design"
        type="date"
        id="awardDate"
        name="awardDate"
        value={formData.awardDate}
        onChange={handleChange}
      />

      <label htmlFor="schoolName">Name of the School:</label>
      <input
        className="input-design"
        type="text"
        id="schoolName"
        name="schoolName"
        placeholder="Name of the School"
        value={formData.schoolName}
        onChange={handleChange}
      />

      <label htmlFor="placeOfAcquisition">Place of Acquisition:</label>
      <input
        className="input-design"
        type="text"
        id="placeOfAcquisition"
        name="placeOfAcquisition"
        placeholder="Place of Acquisition"
        value={formData.placeOfAcquisition}
        onChange={handleChange}
      />

      <label htmlFor="educationDuration">
        Duration of Education (in years):
      </label>
      <input
        className="input-design"
        type="number"
        id="educationDuration"
        name="educationDuration"
        placeholder="Duration in Years"
        value={formData.educationDuration}
        onChange={handleChange}
      />

      <button type="submit">Submit</button>
    </form>
  );
};

export default ProfileBearbeiten;
