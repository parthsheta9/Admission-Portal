import { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import "./ProfileBearbeiten.css";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import { useCountryData } from "../../../contexts/CountryData";
import { useUniversityData } from "../../../contexts/UniversityData";

const UniData = ({
  isReadOnly,
  sec_heading,
  university_country_id,
  university_id,
}) => {
  const { register, watch, setValue } = useFormContext();
  const { t, i18n } = useTranslation();

  const [showDegreeOther, setShowDegreeOther] = useState(false);
  const [showCollegeTypeOther, setShowCollegeTypeOther] = useState(false);
  const [showUniversityOther, setShowUniversityOther] = useState(false);

  const { mappedCountryOptions, countryList, countryLoading, countryError } =
    useCountryData();
  const { mappedUniOptions, universityList } = useUniversityData();

  const handleDegreeChange = (event) => {
    setShowDegreeOther(event.target.value === "other");
  };

  const handleCollegeTypeChange = (event) => {
    setShowCollegeTypeOther(event.target.value === "other");
  };
  const handleUniversityChange = (event) => {
    setShowUniversityOther(event.target.value === "other");
  };

  useEffect(() => {
    // Set university_country_id if it exists
    if (university_country_id) {
      const selectedCountry = countryList?.find(
        (country) => country.id === university_country_id
      );
      if (selectedCountry) {
        setValue("university_country_id", selectedCountry.id); // Set the ID directly
      }
    }
    if (university_id) {
      const selectedUni = universityList?.find(
        (uni) => uni.id === university_id
      );
      if (selectedUni) {
        setValue("university_id", selectedUni.id); // Set the ID directly
      }
    }
  }, [
    i18n.language,
    university_country_id,
    setValue,
    mappedCountryOptions,
    mappedUniOptions,
    countryList,
    universityList,
  ]);

  if (countryLoading) {
    return (
      <div>
        <LoadingAnimation />
      </div>
    );
  }

  if (countryError) {
    return <div>There is an Error</div>;
  }

  return (
    <div className="centerAll">
      <div className="profile-form">
        <p className="sec-header">{sec_heading}</p>
        <div className="subtle-line"></div>
        <div className="form-group">
          <label htmlFor="degree_type">{t("TYPE_DEGREE")} :</label>
          <select
            className="input"
            id="degree_type"
            {...register("degree_type")}
            onChange={handleDegreeChange}
            disabled={isReadOnly}
          >
            <option value="" disabled hidden>
              {t("PLEASE_SELECT")}
            </option>
            <option value="Bachelor">Bachelor</option>
            <option value="other">Other</option>
          </select>
        </div>
        {showDegreeOther && (
          <div className="form-group">
            <label htmlFor="degree_type_other">{t("WHICH")}</label>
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
          <label htmlFor="study_program_name">{t("NAME_DEGREE")} :</label>
          <input
            className="input-design"
            type="text"
            id="study_program_name"
            {...register("study_program_name")}
            placeholder="Name of Degree Program"
            readOnly={isReadOnly}
          />

          <label htmlFor="university_id">{t("NAME_UNI")} :</label>
          <select
            className="input-design"
            type="text"
            id="university_id"
            {...register("university_id")}
            onChange={handleUniversityChange}
            placeholder="Name of College or University"
            disabled={isReadOnly}
          >
            <option value="">{t("PLEASE_SELECT")}</option>
            {mappedUniOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.uni_name}
              </option>
            ))}
            <option value="other">Other</option>
          </select>
          {showUniversityOther && (
            <>
              <label htmlFor="university_name_other">{t("WHICH")}</label>
              <input
                type="text"
                id="university_name_other"
                {...register("university_name_other")}
                placeholder={t("WHICH")}
                className="input-design"
              />
            </>
          )}

          <label htmlFor="university_city">{t("PLACE_UNI")} :</label>
          <input
            className="input-design"
            type="text"
            id="university_city"
            {...register("university_city")}
            placeholder="Place of the College or University"
            readOnly={isReadOnly}
          />

          <label htmlFor="university_type">{t("TYPE_UNI")}:</label>
          <select
            className="input"
            id="university_type"
            {...register("university_type")}
            onChange={handleCollegeTypeChange}
            disabled={isReadOnly}
          >
            <option value="" disabled hidden>
              {t("PLEASE_SELECT")}
            </option>
            <option value="universityTechnical">{t("UNI_TECH")}</option>
            <option value="universityAppliedScience">{t("UNI_APPLIED")}</option>
            <option value="other">Other</option>
          </select>
          {showCollegeTypeOther && (
            <>
              <label htmlFor="university_type_other">{t("WHICH")}</label>
              <input
                className="input-design"
                type="text"
                id="university_type_other"
                {...register("university_type_other")}
                placeholder="Specify College Type"
              />
            </>
          )}
          <>
            <label htmlFor="university_country_id">{t("COUNTRY_UNI")} :</label>
            <select
              id="university_country_id"
              className="input"
              {...register("university_country_id")}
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
          </>
        </div>
      </div>
    </div>
  );
};

export default UniData;
