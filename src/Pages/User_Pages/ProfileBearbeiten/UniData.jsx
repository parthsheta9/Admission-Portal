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
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();
  const { t, i18n } = useTranslation();

  const [showDegreeOther, setShowDegreeOther] = useState(false);
  const [showCollegeTypeOther, setShowCollegeTypeOther] = useState(false);
  const [universityName, setUniversityName] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showMatriculation, setShowMatriculation] = useState(false);
  const { mappedCountryOptions, countryList, countryLoading, countryError } =
    useCountryData();
  const { mappedUniOptions, universityList } = useUniversityData();
  console.log(mappedCountryOptions);
  const selectedUniversityId =
    university_id ?? watch(`study_degrees.${index}.university_id`);
  console.log(selectedUniversityId);
  console.log(mappedUniOptions, "mappedUniOptions");
  const selectedCountryId = watch(
    `study_degrees.${index}.university_country_id`
  );
  console.log(selectedCountryId);
  useEffect(() => {
    const selectedUniversityId = watch(`study_degrees.${index}.university_id`);

    if (selectedUniversityId && universityList?.length) {
      const selectedUni = universityList.find(
        (uni) => uni.id === selectedUniversityId
      );

      if (selectedUni) {
        setUniversityName(selectedUni.name);
        setShowMatriculation(selectedUni.is_home === true);
      } else {
        setUniversityName(selectedUniversityId);
      }
    } else if (selectedUniversityId) {
      setUniversityName(selectedUniversityId);
    }

    if (university_country_id && countryList?.length) {
      const selectedCountry = countryList.find(
        (country) => country.id === university_country_id
      );

      if (selectedCountry) {
        console.log(selectedCountry);
        setValue(
          `study_degrees.${index}.university_country_id`,
          selectedCountry.id
        );
      }
    }
  }, [
    university_id,
    university_country_id,
    universityList,
    countryList,
    watch,
    setValue,
    index,
  ]);

  useEffect(() => {
    console.log("selectedCountryId", selectedCountryId);
    console.log("mappedUniOptions sample", mappedUniOptions?.slice?.(0, 3));
  }, [selectedCountryId, mappedUniOptions]);

  const handleUniversityInputChange = (e) => {
    const value = e.target.value;
    setUniversityName(value);

    setValue(`study_degrees.${index}.university_id`, "", {
      shouldValidate: true,
      shouldDirty: true,
    });

    setShowSuggestions(value.trim().length > 0);
  };

  const stripDiacritics = (s) =>
    (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const normalize = (s) =>
    stripDiacritics(s)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  const fuzzyIncludes = (haystack, needle) => {
    const h = normalize(haystack);
    const n = normalize(needle);
    if (!n) return false;
    return h.includes(n);
  };

  const query = universityName.trim();
  const selectedCountryIdStr =
    selectedCountryId != null ? String(selectedCountryId) : "";

  const filteredUnis = (mappedUniOptions || [])
    .map((uni) => {
      if (!selectedCountryIdStr) return null;
      if (String(uni.country_id) !== selectedCountryIdStr) return null;

      if (!query) return null;

      const displayName = uni.uni_name ?? uni.name ?? "";

      const mainMatch = fuzzyIncludes(displayName, query);

      const aliases = Array.isArray(uni.name_list) ? uni.name_list : [];
      const matchedAlias =
        !mainMatch && aliases.find((a) => fuzzyIncludes(a, query));

      if (!(mainMatch || matchedAlias)) return null;

      return {
        ...uni,
        __displayName: displayName,
        __matchedAlias: matchedAlias || null,
      };
    })
    .filter(Boolean);

  const handleSuggestionSelect = (option) => {
    setUniversityName(
      option.__displayName || option.uni_name || option.name || ""
    );

    setValue(`study_degrees.${index}.university_id`, option.id, {
      shouldValidate: true,
      shouldDirty: true,
    });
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
            className={` ${
              errors?.study_degrees?.[index]?.type ? "invalid-input" : ""
            }`}
            id={`study_degrees.${index}.type`}
            {...register(`study_degrees.${index}.type`, {
              required: t("REQUIRED_FIELD"),
            })}
            onChange={(e) => {
              const val = e.target.value;
              setShowDegreeOther(val === "Other");

              if (val !== "Other") {
                setValue(`study_degrees.${index}.type_other`, "", {
                  shouldValidate: true,
                  shouldDirty: true,
                });
              }
            }}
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
              {...register(`study_degrees.${index}.degree_type_other`, {
                required: t("REQUIRED_FIELD"),
              })}
              placeholder={t("WHICH")}
              className={` ${
                errors?.study_degrees?.[index]?.type_other
                  ? "invalid-input"
                  : ""
              }`}
              readOnly={isReadOnly}
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor={`study_degrees.${index}.name`}>
            {t("NAME_DEGREE")} :
          </label>
          <input
            className={` ${
              errors?.study_degrees?.[index]?.name ? "invalid-input" : ""
            }`}
            type="text"
            id={`study_degrees.${index}.name`}
            {...register(`study_degrees.${index}.name`, {
              required: t("REQUIRED_FIELD"),
            })}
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
            className={` ${
              errors?.study_degrees?.[index]?.university_country_id
                ? "invalid-input"
                : ""
            }`}
            {...register(`study_degrees.${index}.university_country_id`, {
              required: t("REQUIRED_FIELD"),
            })}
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
              className={` ${
                errors?.study_degrees?.[index]?.university_id
                  ? "invalid-input"
                  : ""
              }`}
              value={universityName} // Use controlled value to show the name
              onChange={handleUniversityInputChange} // Update name on input change
              onFocus={() => setShowSuggestions(true)}
              placeholder="Universität auswählen oder neu eingeben"
              disabled={isReadOnly}
            />
            {showSuggestions &&
              selectedCountryId &&
              filteredUnis.length > 0 && (
                <ul className="dropdown-list">
                  {filteredUnis.map((option) => (
                    <li
                      key={option.id}
                      onClick={() => handleSuggestionSelect(option)}
                      style={{ cursor: "pointer" }}
                    >
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <span>{option.__displayName}</span>
                        {option.__matchedAlias && (
                          <small style={{ opacity: 0.7 }}>
                            matched alias: “{option.__matchedAlias}”{" "}
                          </small>
                        )}
                      </div>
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
                type="number"
                id={`study_degrees.${index}.matriculation_number`}
                {...register(`study_degrees.${index}.matriculation_number`)}
                placeholder={t("MATRICULATION_NUMBER")}
                className={` ${
                  errors?.study_degrees?.[index]?.matriculation_number
                    ? "invalid-input"
                    : ""
                }`}
              />

              <label
                htmlFor={`study_degrees.${index}.credits_other_university`}
              >
                Haben Sie sich in Ihrem Studium Leistungen anderer dt.
                Hochschulen oder aus dem Ausland anerkennen lassen?
              </label>
              <select
                type="number"
                id={`study_degrees.${index}.credits_other_university`}
                {...register(
                  `study_degrees.${index}.credits_other_university`,
                  {
                    required: t("REQUIRED_FIELD"),
                  }
                )}
                placeholder={t("credits_other_university")}
                className={` ${
                  errors?.study_degrees?.[index]?.credits_other_university
                    ? "invalid-input"
                    : ""
                }`}
              >
                <option value="" disabled hidden>
                  {t("PLEASE_SELECT")}
                </option>
                <option value="Yes">{t("YES")}</option>
                <option value="No">{t("NO")}</option>
              </select>
            </>
          )}
        </div>

        <div className="form-group">
          <label htmlFor={`study_degrees.${index}.university_city`}>
            {t("PLACE_UNI")} :
          </label>
          <input
            type="text"
            id={`study_degrees.${index}.university_city`}
            {...register(`study_degrees.${index}.university_city`, {
              required: t("REQUIRED_FIELD"),
            })}
            placeholder={t("PLACE_UNI")}
            readOnly={isReadOnly}
            className={` ${
              errors?.study_degrees?.[index]?.university_city
                ? "invalid-input"
                : ""
            }`}
          />
        </div>

        <div className="form-group">
          <label htmlFor={`study_degrees.${index}.university_type`}>
            {t("TYPE_UNI")}:
          </label>
          <select
            id={`study_degrees.${index}.university_type`}
            {...register(`study_degrees.${index}.university_type`, {
              required: t("REQUIRED_FIELD"),
            })}
            onChange={(e) =>
              setShowCollegeTypeOther(e.target.value === "other")
            }
            disabled={isReadOnly}
            className={` ${
              errors?.study_degrees?.[index]?.university_type
                ? "invalid-input"
                : ""
            }`}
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
            <option value="other">{t("OTHER")}</option>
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
