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

    // If selectedUniversityId exists, find the corresponding university
    if (selectedUniversityId && universityList?.length) {
      const selectedUni = universityList.find(
        (uni) => uni.id === selectedUniversityId
      );

      if (selectedUni) {
        setUniversityName(selectedUni.name); // Set the university name here
        setShowMatriculation(selectedUni.is_home === true); // Update matriculation info
      } else {
        // If it's not a valid ID, treat it as a manually entered name
        setUniversityName(selectedUniversityId);
      }
    } else if (selectedUniversityId) {
      // If there's a value but no universityList yet, set it as name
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
    const value = e.target.value; // <-- no trim here
    setUniversityName(value);

    // clear stored ID because the user is typing a free-text name
    setValue(`study_degrees.${index}.university_id`, "", {
      shouldValidate: true,
      shouldDirty: true,
    });

    setShowSuggestions(value.trim().length > 0); // use a trimmed copy only for logic
  };

  // --- Helpers (place above filteredUnis) ---

  // diacritics stripper that works even where \p{Diacritic} isn't supported
  const stripDiacritics = (s) =>
    (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // combining marks

  // Fuzzy normalizer: lower, strip accents, drop punctuation/hyphens, collapse spaces
  const normalize = (s) =>
    stripDiacritics(s)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ") // keep letters/digits, turn the rest into spaces
      .trim();

  const fuzzyIncludes = (haystack, needle) => {
    const h = normalize(haystack);
    const n = normalize(needle);
    if (!n) return false;
    return h.includes(n);
  };

  // --- Filtered suggestions (drop-in replacement) ---

  const input = universityName;
  const query = universityName.trim();
  const selectedCountryIdStr =
    selectedCountryId != null ? String(selectedCountryId) : "";

  // NOTE: if your option objects use a different key than country_id,
  // change it here (e.g., uni.countryId).
  const filteredUnis = (mappedUniOptions || [])
    .map((uni) => {
      // 1) Require a selected country and match it strictly
      if (!selectedCountryIdStr) return null;
      if (String(uni.country_id) !== selectedCountryIdStr) return null;

      if (!query) return null;

      // 2) Support both uni_name and name as the canonical display name
      const displayName = uni.uni_name ?? uni.name ?? "";

      // 3) Fuzzy match against canonical name and aliases
      const mainMatch = fuzzyIncludes(displayName, query);

      const aliases = Array.isArray(uni.name_list) ? uni.name_list : [];
      const matchedAlias =
        !mainMatch && aliases.find((a) => fuzzyIncludes(a, query));

      if (!(mainMatch || matchedAlias)) return null;

      // 4) Preserve original object, add helper fields for UI if you want
      return {
        ...uni,
        __displayName: displayName,
        __matchedAlias: matchedAlias || null,
      };
    })
    .filter(Boolean);

  // **Handle selection from dropdown**
  const handleSuggestionSelect = (option) => {
    // show canonical name in the input
    setUniversityName(
      option.__displayName || option.uni_name || option.name || ""
    );
    // store the ID in the form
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
