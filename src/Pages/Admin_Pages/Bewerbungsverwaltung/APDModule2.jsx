import React, { useEffect, useMemo, useState } from "react";
import { useFormContext } from "react-hook-form";
import { useCountryData } from "../../../contexts/CountryData";
import { useUniversityData } from "../../../contexts/UniversityData";
import { useTranslation } from "react-i18next";

const APDModule2 = ({ index, showMatriculation }) => {
  const { register, watch, setValue } = useFormContext();
  const base = `study_degrees_admin.${index}`;
  const { universityList, mappedUniOptions } = useUniversityData();
  const { mappedCountryOptions, countryList, isLoading, isError } =
    useCountryData();
  const { t } = useTranslation();

  const selectedCountryId = watch(`${base}.university_country_id`);
  const currentUniId = watch(`${base}.university_id`);
  const selectedUni = universityList?.find(
    (u) => String(u.id) === String(currentUniId),
  );

  const universityName = selectedUni?.name || currentUniId;
  const [universityInput, setUniversityInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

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

  useEffect(() => {
    if (!currentUniId) return;
    setUniversityInput(universityName || "");
  }, [currentUniId, universityName]);

  const filteredUnis = useMemo(() => {
    const query = universityInput.trim();
    const selectedCountryIdStr =
      selectedCountryId != null ? String(selectedCountryId) : "";

    if (!selectedCountryIdStr || !query) return [];

    const options = Array.isArray(mappedUniOptions)
      ? mappedUniOptions
      : (universityList || []).map((u) => ({
          id: u.id,
          country_id: u.country_id,
          name: u.name,
          uni_name: u.name,
          name_list: [],
        }));

    return options
      .map((uni) => {
        if (String(uni.country_id) !== selectedCountryIdStr) return null;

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
      .filter(Boolean)
      .slice(0, 30);
  }, [mappedUniOptions, selectedCountryId, universityInput, universityList]);

  const handleUniversityInputChange = (e) => {
    const val = e.target.value;
    setUniversityInput(val);

    setValue(`${base}.university_id`, "", { shouldDirty: true });
    setShowSuggestions(val.trim().length > 0);
  };

  const handleSuggestionSelect = (option) => {
    setUniversityInput(
      option.__displayName || option.uni_name || option.name || "",
    );
    setValue(`${base}.university_id`, option.id, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setShowSuggestions(false);
  };

  const shouldShowMatriculation =
    showMatriculation || selectedUni?.is_home === true;
  return (
    <>
      <select
        className="admin-input-userdata"
        id={`degreeType-${index}`}
        {...register(`${base}.type`)}
      >
        <option value="" disabled hidden>
          {t("PLEASE_SELECT")}
        </option>
        <option value="Bachelor">Bachelor</option>
        <option value="Other">{t("OTHER")}</option>
      </select>
      <input
        className="admin-input-userdata"
        type="text"
        id={`degreeProgramName-${index}`}
        name="degreeProgramName"
        placeholder="Name of the degree Programm"
        {...register(`${base}.name`)}
      />
      <select
        className="admin-input-userdata"
        id={`degreeProgramName-${index}`}
        {...register(`${base}.university_country_id`)}
      >
        {mappedCountryOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {option.country_name}
          </option>
        ))}
      </select>
      <div style={{ position: "relative" }}>
        <input type="hidden" {...register(`${base}.university_id`)} />
        <input
          className="admin-input-userdata"
          type="text"
          style={{ marginBottom: "15px" }}
          id={`collegeCountry-${index}`}
          value={universityInput}
          onChange={handleUniversityInputChange}
          onFocus={() => setShowSuggestions(true)}
          placeholder={t("NAME_UNI")}
        />
        {showSuggestions && selectedCountryId && filteredUnis.length > 0 && (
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
                      matched alias: “{option.__matchedAlias}”
                    </small>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <input
        className="admin-input-userdata"
        type="number"
        style={{ marginBottom: "15px" }}
        {...register(`${base}.matriculation_number`)}
        placeholder="Matriculation Nummer"
      />

      <input
        className="admin-input-userdata"
        type="text"
        id={`collegePlace-${index}`}
        {...register(`${base}.university_city`)}
        placeholder="Place of the College or University"
      />

      <select
        className="admin-input-userdata"
        id={`collegeType-${index}`}
        {...register(`${base}.university_type`)}
        placeholder="Select"
      >
        <option value="" disabled hidden>
          {t("PLEASE_SELECT")}
        </option>
        <option value="University / Technical College">{t("UNI_TECH")}</option>
        <option value="University of Applied Sciences">
          {t("UNI_APPLIED")}
        </option>
        <option value="other">{t("OTHER")}</option>
      </select>
    </>
  );
};

export default APDModule2;
