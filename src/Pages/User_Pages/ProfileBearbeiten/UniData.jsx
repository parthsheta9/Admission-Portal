import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import "./ProfileBearbeiten.css";

const UniData = ({ isReadOnly, sec_heading }) => {
  const { register } = useFormContext();
  const { t, i18n } = useTranslation();
  const options = [
    { id: 1, value: "Munich", label: "Munich" },
    { id: 2, value: "Berlin", label: "Berlin" },
  ];
  const [collegeCountry, setCollegeCountry] = useState("");
  const [showDegreeOther, setShowDegreeOther] = useState(false);
  const [showCollegeTypeOther, setShowCollegeTypeOther] = useState(false);

  const handleDegreeChange = (event) => {
    setShowDegreeOther(event.target.value === "other");
  };

  const handleCollegeTypeChange = (event) => {
    setShowCollegeTypeOther(event.target.value === "other");
  };

  return (
    <div className="centerAll">
      <div className="profile-form">
        <p className="sec-header">{sec_heading}</p>
        <div className="subtle-line"></div>
        <div className="form-group">
          <label htmlFor="degree_type">{t("TYPE_DEGREE")}</label>
          <select
            className="input"
            id="degree_type"
            {...register("degree_type")}
            onChange={handleDegreeChange}
            disabled={isReadOnly}
          >
            <option value="previousBachelor">
              Previous selection: Bachelor
            </option>
            <option value="bachelor">Bachelor</option>
            <option value="other">Other</option>
          </select>
        </div>
        {showDegreeOther && (
          <div className="form-group">
            <label htmlFor="degree_type_other">Which?</label>
            <input
              type="text"
              id="degree_type_other"
              {...register("degree_type_other")}
              placeholder="If other, which?"
              className="input-design"
              readOnly={isReadOnly}
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="study_program_name">{t("NAME_DEGREE")}</label>
          <input
            className="input-design"
            type="text"
            id="study_program_name"
            {...register("study_program_name")}
            placeholder="Name of Degree Program"
            readOnly={isReadOnly}
          />

          <label htmlFor="university">{t("NAME_UNI")}</label>
          <input
            className="input-design"
            type="text"
            id="university"
            {...register("university")}
            placeholder="Name of College or University"
            readOnly={isReadOnly}
          />

          <label htmlFor="university_city">{t("PLACE_UNI")}</label>
          <input
            className="input-design"
            type="text"
            id="university_city"
            {...register("university_city")}
            placeholder="Place of the College or University"
            readOnly={isReadOnly}
          />

          <label htmlFor="university_type">{t("TYPE_UNI")}</label>
          <select
            className="input"
            id="university_type"
            {...register("university_type")}
            onChange={handleCollegeTypeChange}
            disabled={isReadOnly}
          >
            <option value="previousUniversity">
              Previous selection: Wissenschaftliche Hochschule (Universität /
              Technische Hochschule)
            </option>
            <option value="universityTechnical">
              University / Technical College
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
              id="university_type_other"
              {...register("university_type_other")}
              placeholder="Specify College Type"
            />
          )}

          <label htmlFor="university_country">{t("COUNTRY_UNI")}</label>
          <select
            id="university_country"
            className="input"
            {...register("university_country")}
            disabled={isReadOnly}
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
          {collegeCountry && (
            <p>country of the college or university: {collegeCountry}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UniData;
