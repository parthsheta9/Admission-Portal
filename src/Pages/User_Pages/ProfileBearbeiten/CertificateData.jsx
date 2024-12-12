import React, { useState } from "react";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

const CertificateData = () => {
  const { register } = useFormContext();
  const { t } = useTranslation();
  const options = ["Bonn", "Cologne"];
  const [certificateCountry, setCertificateCountry] = useState("");
  return (
    <div className="centerAll">
      <form className="profile-form">
        <p className="sec-header">{t("SECONDARY_SCHOOL_CERTIFICATE")}</p>
        <div class="subtle-line"></div>
        <div className="form-group">
          <label htmlFor="qualification_country">
            {t("COUNTRY_CERTIFICATE")}
          </label>

          <select
            type="text"
            className="input"
            id="qualification_country"
            {...register("qualification_country")}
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

          <label htmlFor="qualification_type">{t("TYPE_CERTIFICATE")}</label>
          <input
            className="input-design"
            type="text"
            id="qualification_type"
            {...register("qualification_type")}
            placeholder="Type of Certificate"
          />

          <label htmlFor="qualification_date">{t("DATE_OF_AWARD")}</label>
          <input
            className="input-design"
            type="date"
            id="qualification_date"
            {...register("qualification_date")}
          />

          <label htmlFor="qualification_school">{t("SCHOOL_NAME")}</label>
          <input
            className="input-design"
            type="text"
            id="qualification_school"
            {...register("qualification_school")}
            placeholder="Name of the School"
          />

          <label htmlFor="qualification_city">{t("ACQUISITION_PLACE")}</label>
          <input
            className="input-design"
            type="text"
            id="qualification_city"
            {...register("qualification_city")}
            placeholder="Place of Acquisition"
          />

          <label htmlFor="educationDuration">{t("EDUCATION_DURATION")}</label>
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
