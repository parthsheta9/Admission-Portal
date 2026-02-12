import React, { useCallback, useEffect, useRef, useState } from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { useUniversityData } from "../../../../contexts/UniversityData";
import { useCountryData } from "../../../../contexts/CountryData";
import "./Module.css";

const AddModules = ({ name }) => {
  const {
    control,
    register,
    setValue,
    watch,
    getValues,
    formState: { errors },
  } = useFormContext();
  const { t } = useTranslation();
  const { getUniversityName, mappedUniOptions } = useUniversityData();
  const { mappedCountryOptions } = useCountryData();
  const { fields, append, remove } = useFieldArray({ control, name });
  const watchedModules = watch(name);
  const [universityNames, setUniversityNames] = useState({});
  const [showSuggestions, setShowSuggestions] = useState({});
  const moduleNameRefs = useRef({});
  const [pendingFocusIndex, setPendingFocusIndex] = useState(null);

  const inferCountryIdFromUniId = useCallback(
    (uniId) => {
      if (!uniId || !mappedUniOptions?.length) return "";
      return (
        mappedUniOptions.find((u) => String(u.id) === String(uniId))
          ?.country_id || ""
      );
    },
    [mappedUniOptions],
  );

  const getFieldError = (index, fieldName) => {
    return errors?.[name]?.[index]?.[fieldName];
  };

  useEffect(() => {
    if (watchedModules && watchedModules.length > 0) {
      const namesMapping = {};
      watchedModules.forEach((mod, index) => {
        const val = mod.university_name;
        if (val) {
          const resolved = getUniversityName(val);
          namesMapping[index] = resolved || val;

          const currentCountry = getValues(`${name}.${index}.country_id`);
          if (!currentCountry) {
            const inferredCountryId = inferCountryIdFromUniId(val);
            if (inferredCountryId) {
              setValue(
                `${name}.${index}.country_id`,
                String(inferredCountryId),
              );
            }
          }
        }
      });

      setUniversityNames((prev) => {
        if (JSON.stringify(prev) === JSON.stringify(namesMapping)) return prev;
        return namesMapping;
      });
    } else if (fields.length === 0) {
      const initialUniId = localStorage.getItem("initialUniId");
      const initialUniName = localStorage.getItem("initialUniName");

      const initialUniCountryId = initialUniId
        ? inferCountryIdFromUniId(initialUniId)
        : "";

      append({
        module_name: "",
        country_id: String(initialUniCountryId || ""),
        university_name: initialUniId || "",
        credits: "",
      });
      setUniversityNames({ 0: initialUniName || "" });
    }
  }, [
    watchedModules,
    getUniversityName,
    fields.length,
    append,
    inferCountryIdFromUniId,
    mappedUniOptions,
    getValues,
    name,
    setValue,
  ]);

  useEffect(() => {
    if (pendingFocusIndex === null) return;
    const el = moduleNameRefs.current[pendingFocusIndex];
    if (!el) return;

    requestAnimationFrame(() => {
      el.focus();
      if (typeof el.select === "function") el.select();
      setPendingFocusIndex(null);
    });
  }, [pendingFocusIndex]);

  const handleCountryChange = (index) => {
    setValue(`${name}.${index}.university_name`, "", {
      shouldValidate: true,
      shouldDirty: true,
    });
    setUniversityNames((prev) => ({ ...prev, [index]: "" }));
    setShowSuggestions((prev) => ({ ...prev, [index]: false }));
  };

  const handleUniversityInputChange = (index, value) => {
    setUniversityNames((prev) => ({ ...prev, [index]: value }));

    const selectedCountryId = getValues(`${name}.${index}.country_id`);

    const countryFilteredUnis = selectedCountryId
      ? mappedUniOptions?.filter(
          (u) => String(u.country_id) === String(selectedCountryId),
        ) || []
      : [];

    const foundUni = countryFilteredUnis.find(
      (u) => (u.uni_name || "").toLowerCase() === value.trim().toLowerCase(),
    );

    setValue(
      `${name}.${index}.university_name`,
      foundUni ? foundUni.id : value,
      { shouldValidate: true, shouldDirty: true },
    );

    setShowSuggestions((prev) => ({
      ...prev,
      [index]: Boolean(selectedCountryId) && value.length > 0,
    }));
  };

  const handleSuggestionSelect = (index, option) => {
    setUniversityNames((prev) => ({ ...prev, [index]: option.uni_name }));

    setValue(`${name}.${index}.university_name`, option.id, {
      shouldValidate: true,
      shouldDirty: true,
    });

    setShowSuggestions((prev) => ({ ...prev, [index]: false }));
  };

  const addNewModule = () => {
    const currentModules = getValues(name) || [];
    const lastIndex = currentModules.length - 1;
    const nextIndex = currentModules.length;

    let prevUniId = "";
    let prevUniName = "";

    if (lastIndex >= 0) {
      prevUniId = currentModules[lastIndex].university_name;
      prevUniName =
        universityNames[lastIndex] || getUniversityName(prevUniId) || prevUniId;
    } else {
      prevUniId = localStorage.getItem("initialUniId") || "";
      prevUniName = getUniversityName(prevUniId) || "";
    }

    let prevCountryId =
      lastIndex >= 0 ? currentModules[lastIndex].country_id : "";

    if (!prevCountryId) {
      prevCountryId = inferCountryIdFromUniId(prevUniId);
    }

    prevCountryId = String(prevCountryId || "");

    append({
      module_name: "",
      country_id: prevCountryId,
      university_name: prevUniId,
      credits: "",
    });

    setUniversityNames((prev) => ({
      ...prev,
      [nextIndex]: prevUniName,
    }));

    setPendingFocusIndex(nextIndex);
  };

  return (
    <div style={{ marginTop: "70px", marginBottom: "20px" }}>
      <div className="CRFModule2-container">
        <div>{t("MODULE_TITEL")}</div>
        <div>{t("COUNTRY_UNI")}</div>
        <div>{t("UNI_NAME")}</div>
        <div>{t("CREDITS_TITLE")}</div>
      </div>
      <div className="line"></div>

      {fields.map((item, index) => {
        const currentDisplayValue = universityNames[index] || "";

        const selectedCountryId = watchedModules?.[index]?.country_id;

        const filteredUnis =
          mappedUniOptions?.filter((uni) => {
            if (!selectedCountryId) return false;
            if (String(uni.country_id) !== String(selectedCountryId))
              return false;
            if (!currentDisplayValue) return false;
            return (uni.uni_name || "")
              .toLowerCase()
              .includes(currentDisplayValue.toLowerCase());
          }) || [];

        const countryRegister = register(`${name}.${index}.country_id`, {
          required: true,
        });

        const moduleNameRegister = register(`${name}.${index}.module_name`, {
          required: t("MODULE_NAME_REQUIRED"),
        });

        return (
          <div className="dynamic-input" key={item.id}>
            {/* Module Name Field */}
            <div style={{ marginRight: "20px" }}>
              <input
                className={`dynamic-input-element ${
                  getFieldError(index, "module_name") ? "invalid-input" : ""
                }`}
                placeholder={t("MODULE_NAME")}
                {...moduleNameRegister}
                ref={(el) => {
                  moduleNameRegister.ref(el);
                  if (el) moduleNameRefs.current[index] = el;
                }}
              />
            </div>

            <div style={{ marginRight: "20px" }}>
              <select
                className={`dynamic-input-element ${
                  getFieldError(index, "country_id") ? "invalid-input" : ""
                }`}
                {...countryRegister}
                onChange={(e) => {
                  countryRegister.onChange(e);
                  handleCountryChange(index);
                }}
              >
                <option value="" disabled hidden>
                  {t("PLEASE_SELECT")}
                </option>
                {(mappedCountryOptions || []).map((option) => (
                  <option key={option.id} value={String(option.id)}>
                    {option.country_name}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ position: "relative", marginRight: "20px" }}>
              <input
                className={`dynamic-input-element ${
                  getFieldError(index, "university_name") ? "invalid-input" : ""
                }`}
                placeholder={t("UNI_NAME")}
                autoComplete="off"
                value={currentDisplayValue}
                onChange={(e) =>
                  handleUniversityInputChange(index, e.target.value)
                }
                onFocus={() =>
                  setShowSuggestions((prev) => ({ ...prev, [index]: true }))
                }
                disabled={!selectedCountryId}
                onBlur={() => {
                  setTimeout(
                    () =>
                      setShowSuggestions((prev) => ({
                        ...prev,
                        [index]: false,
                      })),
                    200,
                  );
                }}
              />

              <input
                type="hidden"
                {...register(`${name}.${index}.university_name`, {
                  required: true,
                })}
              />

              {showSuggestions[index] && filteredUnis.length > 0 && (
                <ul className="dropdown-list">
                  {filteredUnis.map((option) => (
                    <li
                      key={option.id}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSuggestionSelect(index, option);
                      }}
                      style={{ cursor: "pointer" }}
                    >
                      {option.uni_name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Credits Field */}
            <div>
              <input
                style={{ minWidth: "200px" }}
                type="number"
                onKeyDown={(e) =>
                  ["e", "E", "+", "-"].includes(e.key) && e.preventDefault()
                }
                className={`dynamic-input-element ${
                  getFieldError(index, "credits") ? "invalid-input" : ""
                }`}
                placeholder={t("NO_OF_CREDITS")}
                {...register(`${name}.${index}.credits`, { required: true })}
                onInput={(e) =>
                  (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
                }
              />
            </div>

            {/* Delete Action */}
            <div>
              {index === 0 ? (
                <div />
              ) : (
                <button
                  type="button"
                  className="dynamic-input-element delete-btn"
                  style={{
                    cursor: "pointer",
                    height: "90%",
                    marginLeft: "80px",
                    marginTop: "2px",
                  }}
                  onClick={() => {
                    remove(index);
                    const updatedNames = { ...universityNames };
                    delete updatedNames[index];
                    setUniversityNames(updatedNames);
                  }}
                >
                  <FontAwesomeIcon icon={faTrash} color="white" />
                </button>
              )}
            </div>
          </div>
        );
      })}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <button
          type="button"
          className="dynamic-input-btn"
          onClick={addNewModule}
          style={{
            margin: "40px 65px 0px 40px",
            width: "240px",
            height: "50px",
            fontSize: "22px",
            cursor: "pointer",
          }}
        >
          {t("ADD_MODULE")}
        </button>
      </div>
    </div>
  );
};

export default AddModules;
