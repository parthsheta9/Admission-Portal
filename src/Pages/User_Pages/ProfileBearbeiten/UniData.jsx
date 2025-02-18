import { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import "./ProfileBearbeiten.css";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import { useCountryData } from "../../../contexts/CountryData";
import { useUniversityData } from "../../../contexts/UniversityData";

const UniData = ({
  isReadOnly,
  university_country_id,
  university_id,
  index,
}) => {
  const { register, watch, setValue } = useFormContext();
  const { t, i18n } = useTranslation();

  const [showDegreeOther, setShowDegreeOther] = useState(false);
  const [showCollegeTypeOther, setShowCollegeTypeOther] = useState(false);
  const [universitySearchValue, setUniversitySearchValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showMatriculation, setShowMatriculation] = useState(false);

  const { mappedCountryOptions, countryList, countryLoading, countryError } =
    useCountryData();
  const { mappedUniOptions, universityList } = useUniversityData();

  useEffect(() => {
    if (university_id) {
      const selectedUni = universityList?.find(
        (uni) => uni.id === university_id
      );
      if (selectedUni) {
        setUniversitySearchValue(selectedUni.uni_name);
        setValue(`study_degrees.${index}.university_id`, selectedUni.id);
        if (selectedUni.id === "b187ad94-53ec-43fc-b1b7-d4122bc0be9f") {
          setShowMatriculation(true);
        } else {
          setShowMatriculation(false);
        }
      }
    }
    if (university_country_id) {
      const selectedCountry = countryList?.find(
        (country) => country.id === university_country_id
      );
      if (selectedCountry) {
        setValue(
          `study_degrees.${index}.university_country_id`,
          selectedCountry.id
        );
      }
    }
  }, [
    i18n.language,
    university_id,
    university_country_id,
    setValue,
    countryList,
    universityList,
    index,
  ]);

  // ✅ Handle manual input changes for university search
  const handleUniversityInputChange = (e) => {
    setUniversitySearchValue(e.target.value);
    setShowSuggestions(e.target.value.length > 0);
  };

  // ✅ Filter university names based on input
  const filteredUnis = mappedUniOptions?.filter(
    (uni) =>
      typeof universitySearchValue === "string" &&
      uni.uni_name?.toLowerCase().includes(universitySearchValue.toLowerCase())
  );

  // ✅ Select university from dropdown
  const handleSuggestionSelect = (option) => {
    setUniversitySearchValue(option.uni_name); // ✅ Show name in input
    setValue(`study_degrees.${index}.university_id`, option.id); // ✅ Store ID internally
    setShowSuggestions(false);
  };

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
        <p className="sec-header">{t("DEGREE_SEC_HEADING")}</p>
        <div className="subtle-line"></div>

        <div className="form-group">
          <label htmlFor={`study_degrees.${index}.degree_type`}>
            {t("TYPE_DEGREE")} :
          </label>
          <select
            className="input"
            id={`study_degrees.${index}.degree_type`}
            {...register(`study_degrees.${index}.degree_type`)}
            onChange={(e) => setShowDegreeOther(e.target.value === "other")}
            disabled={isReadOnly}
          >
            <option value="" disabled>
              {t("PLEASE_SELECT")}
            </option>
            <option value="Bachelor">Bachelor</option>
            <option value="other">Other</option>
          </select>
        </div>

        {showDegreeOther && (
          <div className="form-group">
            <label htmlFor={`study_degrees.${index}.degree_type_other`}>
              {t("WHICH")}
            </label>
            <input
              type="text"
              id={`study_degrees.${index}.degree_type_other`}
              {...register(`study_degrees.${index}.degree_type_other`)}
              placeholder="If other, which?"
              className="input-design"
              readOnly={isReadOnly}
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor={`study_degrees.${index}.study_program_name`}>
            {t("NAME_DEGREE")} :
          </label>
          <input
            className="input-design"
            type="text"
            id={`study_degrees.${index}.study_program_name`}
            {...register(`study_degrees.${index}.study_program_name`)}
            placeholder="Name of Degree Program"
            readOnly={isReadOnly}
          />
        </div>

        <div className="form-group">
          <label htmlFor={`study_degrees.${index}.university_id`}>
            {t("NAME_UNI")} :
          </label>
          <div style={{ position: "relative" }}>
            <input
              type="text"
              id={`study_degrees.${index}.university_id`}
              className="input-design"
              value={universitySearchValue}
              onChange={handleUniversityInputChange}
              onFocus={() => setShowSuggestions(!!universitySearchValue)}
              placeholder="Universität auswählen oder neu eingeben"
              disabled={isReadOnly}
            />
            {showSuggestions && filteredUnis?.length > 0 && (
              <ul className="dropdown-list">
                {filteredUnis.map((option) => (
                  <li
                    key={option.id}
                    onClick={() => handleSuggestionSelect(option)}
                    style={{ cursor: "pointer" }}
                  >
                    {option.uni_name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {showMatriculation && (
            <>
              <label htmlFor={`study_degrees.${index}.matriculation_number`}>
                {t("MATRICULATION")} :
              </label>
              <input
                className="input-design"
                type="number"
                id={`study_degrees.${index}.matriculation_number`}
                {...register(`study_degrees.${index}.matriculation_number`)}
                placeholder="Enter Matriculation Number"
              />
            </>
          )}
        </div>

        <div className="form-group">
          <label htmlFor={`study_degrees.${index}.university_city`}>
            {t("PLACE_UNI")} :
          </label>
          <input
            className="input-design"
            type="text"
            id={`study_degrees.${index}.university_city`}
            {...register(`study_degrees.${index}.university_city`)}
            placeholder="Place of the College or University"
            readOnly={isReadOnly}
          />
        </div>

        <div className="form-group">
          <label htmlFor={`study_degrees.${index}.university_type`}>
            {t("TYPE_UNI")}:
          </label>
          <select
            className="input"
            id={`study_degrees.${index}.university_type`}
            {...register(`study_degrees.${index}.university_type`)}
            onChange={(e) =>
              setShowCollegeTypeOther(e.target.value === "other")
            }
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
              <label htmlFor={`study_degrees.${index}.university_type_other`}>
                {t("WHICH")}
              </label>
              <input
                className="input-design"
                type="text"
                id={`study_degrees.${index}.university_type_other`}
                {...register(`study_degrees.${index}.university_type_other`)}
                placeholder="Specify College Type"
              />
            </>
          )}

          <label htmlFor={`study_degrees.${index}.university_country_id`}>
            {t("COUNTRY_UNI")} :
          </label>
          <select
            id={`study_degrees.${index}.university_country_id`}
            className="input"
            {...register(`study_degrees.${index}.university_country_id`)}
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
        </div>
      </div>
    </div>
  );
};

export default UniData;
