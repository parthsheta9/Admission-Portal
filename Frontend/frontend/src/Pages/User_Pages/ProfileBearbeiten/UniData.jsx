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
          <label htmlFor="degreeType">{t("TYPE_DEGREE")}</label>
          <select
            className="input"
            id="degreeType"
            {...register("degreeType")}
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
            <label htmlFor="degreeOther">Which?</label>
            <input
              type="text"
              id="degreeOther"
              {...register("degreeOther")}
              placeholder="If other, which?"
              className="input-design"
              readOnly={isReadOnly}
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="degreeProgramName">{t("NAME_DEGREE")}</label>
          <input
            className="input-design"
            type="text"
            id="degreeProgramName"
            {...register("degreeProgramName")}
            placeholder="Name of Degree Program"
            readOnly={isReadOnly}
          />

          <label htmlFor="collegeName">{t("NAME_UNI")}</label>
          <input
            className="input-design"
            type="text"
            id="collegeName"
            {...register("collegeName")}
            placeholder="Name of College or University"
            readOnly={isReadOnly}
          />

          <label htmlFor="collegePlace">{t("PLACE_UNI")}</label>
          <input
            className="input-design"
            type="text"
            id="collegePlace"
            {...register("collegePlace")}
            placeholder="Place of the College or University"
            readOnly={isReadOnly}
          />

          <label htmlFor="collegeType">{t("TYPE_UNI")}</label>
          <select
            className="input"
            id="collegeType"
            {...register("collegeType")}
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
              id="collegeTypeOther"
              {...register("collegeTypeOther")}
              placeholder="Specify College Type"
            />
          )}

          <label htmlFor="collegeCountry">{t("COUNTRY_UNI")}</label>
          <select
            id="collegeCountry"
            className="input"
            {...register("collegeCountry")}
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
