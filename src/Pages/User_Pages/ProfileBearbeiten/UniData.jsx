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
  Primary,
}) => {
  const { register, watch, setValue } = useFormContext();
  const { t, i18n } = useTranslation();

  const [showDegreeOther, setShowDegreeOther] = useState(false);
  const [showCollegeTypeOther, setShowCollegeTypeOther] = useState(false);
  const [universityName, setUniversityName] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showMatriculation, setShowMatriculation] = useState(false);

  const { mappedCountryOptions, countryList, countryLoading, countryError } =
    useCountryData();
  const { mappedUniOptions, universityList } = useUniversityData();

  const selectedUniversityId = watch(`study_degrees.${index}.university_id`);
  const selectedCountryId = watch(
    `study_degrees.${index}.university_country_id`
  );

  useEffect(() => {
    if (selectedUniversityId && universityList?.length) {
      const selectedUni = universityList.find(
        (uni) => uni.id === selectedUniversityId
      );

      if (selectedUni) {
        setValue(`study_degrees.${index}.university_id`, selectedUni.id);
        setShowMatriculation(selectedUni.is_home === true);
      } else {
        setUniversityName(selectedUniversityId); // If it's a manually entered name
      }
    }

    if (university_country_id && countryList?.length) {
      const selectedCountry = countryList.find(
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
    university_id,
    selectedUniversityId,
    university_country_id,
    setValue,
    countryList,
    universityList,
    index,
  ]);

  const handleUniversityInputChange = (e) => {
    const value = e.target.value.trim();
    setUniversityName(value);
    setValue(`study_degrees.${index}.university_id`, value, {
      shouldValidate: true,
      shouldDirty: true,
    });
    setShowSuggestions(value.length > 0);
  };

  // **Filter university suggestions**
  const filteredUnis = (mappedUniOptions || []).filter((uni) => {
    // 1)  match the selected country
    if (selectedCountryId && uni.country_id !== selectedCountryId) {
      return false;
    }
    // 2)  match the typed substring
    return (
      universityName &&
      uni.uni_name.toLowerCase().includes(universityName.toLowerCase())
    );
  });

  // **Handle selection from dropdown**
  const handleSuggestionSelect = (option) => {
    setUniversityName(option.uni_name); //  Show name in the input field
    setValue(`study_degrees.${index}.university_id`, option.id, {
      shouldValidate: true,
      shouldDirty: true,
    }); // ✅ Store ID in form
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
        <p className="sec-header">
          {index + 1}. {""} {""}
          {t("DEGREE_SEC_HEADING")}
        </p>
        <div className="subtle-line"></div>

        {Primary && (
          <div
            style={{
              display: "flex",
              gap: "40px",
              margin: "0px 0px 20px 0px",
            }}
          >
            <input
              style={{ marginTop: "7px" }}
              type="checkbox"
              {...register(`study_degrees.${index}.primary`)}
            ></input>
            <p style={{ fontWeight: "bold", fontSize: "30px" }}>
              Studienabschluss auswählen?
            </p>
          </div>
        )}

        <div className="form-group">
          <label htmlFor={`study_degrees.${index}.type`}>
            {t("TYPE_DEGREE")} :
          </label>
          <select
            className="input"
            id={`study_degrees.${index}.type`}
            {...register(`study_degrees.${index}.type`)}
            onChange={(e) => setShowDegreeOther(e.target.value === "other")}
            disabled={isReadOnly}
          >
            <option value="" disabled hidden>
              {t("PLEASE_SELECT")}
            </option>
            <option value="Bachelor">Bachelor</option>
            <option value="Other">{t("OTHER")}</option>
          </select>
        </div>

        {showDegreeOther && (
          <div className="form-group">
            <label htmlFor={`study_degrees.${index}.type_other`}>
              {t("WHICH")}
            </label>
            <input
              type="text"
              id={`study_degrees.${index}.degree_type_other`}
              {...register(`study_degrees.${index}.type_other`)}
              placeholder={t("WHICH")}
              className="input-design"
              readOnly={isReadOnly}
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor={`study_degrees.${index}.name`}>
            {t("NAME_DEGREE")} :
          </label>
          <input
            className="input-design"
            type="text"
            id={`study_degrees.${index}.name`}
            {...register(`study_degrees.${index}.name`)}
            placeholder={t("NAME_DEGREE")}
            readOnly={isReadOnly}
          />
        </div>

        <div className="form-group">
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

        <div className="form-group">
          <label htmlFor={`study_degrees.${index}.university_id`}>
            {t("NAME_UNI")} :
          </label>
          <div style={{ position: "relative" }}>
            <input
              type="text"
              id={`study_degrees.${index}.university_id`}
              className="input-design"
              {...register(`study_degrees.${index}.university_id`)}
              onChange={handleUniversityInputChange}
              onFocus={() => setShowSuggestions(true)}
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
                placeholder={t("MATRICULATION_NUMBER")}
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
            placeholder={t("PLACE_UNI")}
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
            <option value="University / Technical College">
              {t("UNI_TECH")}
            </option>
            <option value="University of Applied Sciences">
              {t("UNI_APPLIED")}
            </option>
            <option value="other">
              {t("OTHER")}
              </option>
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
                placeholder={t("WHICH")}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UniData;
