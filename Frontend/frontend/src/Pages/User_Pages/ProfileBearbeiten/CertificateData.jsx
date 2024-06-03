import React, { useState } from "react";
import { useFormContext } from "react-hook-form";

const CertificateData = () => {
  const { register } = useFormContext();
  const options = ["Bonn", "Cologne"];
  const [certificateCountry, setCertificateCountry] = useState("");
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        maxWidth: "1250px",
        padding: "20px",
      }}
    >
      <form className="profile-form">
        <p className="sec-header">Secondary School Certificate</p>
        <div class="subtle-line"></div>
        <div className="form-group">
          <label htmlFor="certificateCountry">
            In which country did you acquire your certificate?
          </label>

          <select
            type="text"
            className="input"
            id="certificateCountry"
            {...register("certificateCountry")}
            placeholder="Country"
          >
            <option value="" disabled>
              Please select the Country
            </option>
            {options.map((option) => (
              <option key={option.id} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {certificateCountry && (
            <p>
              In which country did you acquire your certificate? :
              {certificateCountry}
            </p>
          )}

          <label htmlFor="certificateType">Type of Certificate:</label>
          <input
            className="input-design"
            type="text"
            id="certificateType"
            {...register("certificateType")}
            placeholder="Type of Certificate"
          />

          <label htmlFor="awardDate">Date of Award:</label>
          <input
            className="input-design"
            type="date"
            id="awardDate"
            {...register("awardDate")}
          />

          <label htmlFor="schoolName">Name of the School:</label>
          <input
            className="input-design"
            type="text"
            id="schoolName"
            {...register("schoolName")}
            placeholder="Name of the School"
          />

          <label htmlFor="placeOfAcquisition">Place of Acquisition:</label>
          <input
            className="input-design"
            type="text"
            id="placeOfAcquisition"
            {...register("placeOfAcquisition")}
            placeholder="Place of Acquisition"
          />

          <label htmlFor="educationDuration">
            Duration of Education (in years):
          </label>
          <input
            className="input-design"
            type="number"
            id="educationDuration"
            {...register("educationDuration")}
            placeholder="Duration in Years"
          />
        </div>
      </form>
    </div>
  );
};

export default CertificateData;
