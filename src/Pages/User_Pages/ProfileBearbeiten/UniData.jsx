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
  adminMode = false,
  primaryFieldName,
}) => {
  const {
    register,
    watch,
    setValue,
    trigger,
    formState: { errors },
    clearErrors,
  } = useFormContext();
  const { t, i18n } = useTranslation();

  const typeRegister = register(`study_degrees.${index}.type`, {
    required: t("REQUIRED_FIELD"),
  });

  const universityTypeRegister = register(
    `study_degrees.${index}.university_type`,
    {
      required: t("REQUIRED_FIELD"),
    },
  );

  const [showDegreeOther, setShowDegreeOther] = useState(false);
  const [showCollegeTypeOther, setShowCollegeTypeOther] = useState(false);
  const [universityName, setUniversityName] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showMatriculation, setShowMatriculation] = useState(false);
  const { mappedCountryOptions, countryList, countryLoading, countryError } =
    useCountryData();
  const { mappedUniOptions, universityList } = useUniversityData();

  const universityIdFieldName = adminMode
    ? `study_degrees.${index}.university_id_admin`
    : `study_degrees.${index}.university_id`;

  const universityIdErrorKey = adminMode
    ? "university_id_admin"
    : "university_id";

  const universityId = adminMode
    ? watch(`study_degrees.${index}.university_id_admin`)
    : watch(`study_degrees.${index}.university_id`);

  const countryId = adminMode
    ? watch(`study_degrees.${index}.university_country_id_admin`)
    : watch(`study_degrees.${index}.university_country_id`);

  useEffect(() => {
    if (universityId && universityList?.length) {
      const selectedUni = universityList.find((uni) => uni.id === universityId);

      if (selectedUni) {
        setUniversityName(selectedUni.name);
        setShowMatriculation(selectedUni.is_home === true);
      } else {
        setUniversityName(universityId);
      }
    } else if (universityId) {
      setUniversityName(universityId);
    }

    if (isReadOnly) return;

    if (university_country_id && countryList?.length) {
      const selectedCountry = countryList.find(
        (country) => country.id === university_country_id,
      );

      if (selectedCountry) {
        setValue(
          `study_degrees.${index}.university_country_id`,
          selectedCountry.id,
        );
      }
    }
  }, [
    university_id,
    university_country_id,
    universityList,
    countryList,
    watch,
    isReadOnly,
    setValue,
    index,
  ]);

  const handleUniversityInputChange = (e) => {
    const value = e.target.value;
    setUniversityName(value);

    setShowMatriculation(false);
    setValue(universityIdFieldName, value.trim() ? value : "", {
      shouldDirty: true,
      shouldValidate: true,
    });
    clearErrors(universityIdFieldName);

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
  const selectedCountryIdStr = countryId != null ? String(countryId) : "";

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
      option.__displayName || option.uni_name || option.name || "",
    );

    setValue(universityIdFieldName, option.id, {
      shouldDirty: true,
      shouldValidate: true,
    });
    clearErrors(universityIdFieldName);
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
          {index === 0 ? t("MAIN_DEGREE") : `${t("FURTHER_DEGREE")} (${index})`}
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
              style={{ marginTop: "37px" }}
              type="checkbox"
              {...register(
                primaryFieldName ?? `study_degrees.${index}.primary`,
              )}
            ></input>
            <p style={{ fontWeight: "bold", fontSize: "30px" }}>
              Primärer Studienabschluss?
            </p>
          </div>
        )}

        <div className="form-group">
          <label htmlFor={`study_degrees.${index}.type`}>
            {t("TYPE_DEGREE")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <select
            style={{ color: adminMode ? "black" : "" }}
            className={` ${
              errors?.study_degrees?.[index]?.type ? "invalid-input" : ""
            }`}
            id={`study_degrees.${index}.type`}
            {...typeRegister}
            onChange={(e) => {
              typeRegister.onChange(e);
              const val = e.target.value;
              clearErrors(`study_degrees.${index}.type`);
              setShowDegreeOther(val === "Other");

              if (val !== "Other") {
                setValue(`study_degrees.${index}.type_other`, "", {
                  shouldValidate: true,
                  shouldDirty: true,
                });
                clearErrors(`study_degrees.${index}.type_other`);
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
              {t("NAME_OTHER_DEGREE")} :{" "}
              <span style={{ color: "red", fontSize: "25px" }}>*</span>
            </label>
            <input
              type="text"
              id={`study_degrees.${index}.type_other`}
              {...register(`study_degrees.${index}.type_other`, {
                required: t("REQUIRED_FIELD"),
                onChange: () =>
                  clearErrors(`study_degrees.${index}.type_other`),
              })}
              placeholder={t("NAME_OTHER_DEGREE")}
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
            {t("NAME_DEGREE")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <input
            className={` ${
              errors?.study_degrees?.[index]?.name ? "invalid-input" : ""
            }`}
            type="text"
            id={`study_degrees.${index}.name`}
            {...register(`study_degrees.${index}.name`, {
              required: t("REQUIRED_FIELD"),
              onChange: () => clearErrors(`study_degrees.${index}.name`),
            })}
            placeholder={t("NAME_DEGREE")}
            readOnly={isReadOnly}
          />
        </div>

        <div className="form-group">
          <label htmlFor={`study_degrees.${index}.university_country_id`}>
            {t("COUNTRY_UNI")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <select
            style={{ color: adminMode ? "black" : "" }}
            id={`study_degrees.${index}.university_country_id`}
            className={` ${
              errors?.study_degrees?.[index]?.university_country_id
                ? "invalid-input"
                : ""
            }`}
            {...register(
              adminMode
                ? `study_degrees.${index}.university_country_id_admin`
                : `study_degrees.${index}.university_country_id`,
              {
                required: t("REQUIRED_FIELD"),
                onChange: () =>
                  clearErrors(`study_degrees.${index}.university_country_id`),
              },
            )}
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
          <label htmlFor={universityIdFieldName}>
            {t("NAME_UNI")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <div style={{ position: "relative" }}>
            <input
              type="hidden"
              {...register(universityIdFieldName, {
                required: t("REQUIRED_FIELD"),
                onChange: () => clearErrors(universityIdFieldName),
              })}
            />

            <input
              type="text"
              id={`study_degrees.${index}.university_id_display`}
              className={` ${
                errors?.study_degrees?.[index]?.[universityIdErrorKey]
                  ? "invalid-input"
                  : ""
              }`}
              style={adminMode ? { backgroundColor: "#EEEEEE" } : {}}
              value={universityName} //  controlled value to show the name
              onChange={handleUniversityInputChange} // Update name on input change
              onFocus={() => setShowSuggestions(true)}
              placeholder={t("NAME_UNI")}
              disabled={isReadOnly}
            />
            {showSuggestions && countryId && filteredUnis.length > 0 && (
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

          {(showMatriculation || isReadOnly) && (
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
            </>
          )}
        </div>

        <div className="form-group">
          <label htmlFor={`study_degrees.${index}.university_city`}>
            {t("PLACE_UNI")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <input
            type="text"
            id={`study_degrees.${index}.university_city`}
            {...register(`study_degrees.${index}.university_city`, {
              required: t("REQUIRED_FIELD"),
              onChange: () =>
                clearErrors(`study_degrees.${index}.university_city`),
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
            {t("TYPE_UNI")} :{" "}
            <span style={{ color: "red", fontSize: "25px" }}>*</span>
          </label>
          <select
            id={`study_degrees.${index}.university_type`}
            style={{ color: adminMode ? "black" : "" }}
            {...universityTypeRegister}
            onChange={(e) => {
              universityTypeRegister.onChange(e);
              const val = e.target.value;
              clearErrors(`study_degrees.${index}.university_type`);
              setShowCollegeTypeOther(val === "other");

              if (val !== "other") {
                setValue(`study_degrees.${index}.university_type_other`, "", {
                  shouldValidate: true,
                  shouldDirty: true,
                });
                clearErrors(`study_degrees.${index}.university_type_other`);
              }
            }}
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
                {t("NAME_OTHER_UNIVERSITY")} :{" "}
                <span style={{ color: "red", fontSize: "25px" }}>*</span>
              </label>
              <input
                type="text"
                id={`study_degrees.${index}.university_type_other`}
                {...register(`study_degrees.${index}.university_type_other`, {
                  required: t("REQUIRED_FIELD"),
                  onChange: () =>
                    clearErrors(`study_degrees.${index}.university_type_other`),
                })}
                placeholder={t("NAME_OTHER_UNIVERSITY")}
                readOnly={isReadOnly}
                className={`input-design ${
                  errors?.study_degrees?.[index]?.university_type_other
                    ? "invalid-input"
                    : ""
                }`}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UniData;
