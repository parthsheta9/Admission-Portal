import React, { useEffect, useState } from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { useUniversityData } from "../../../../contexts/UniversityData";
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
  const { fields, append, remove } = useFieldArray({ control, name });
  const watchedModules = watch(name);
  const [universityNames, setUniversityNames] = useState({});
  const [showSuggestions, setShowSuggestions] = useState({});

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
        }
      });

      setUniversityNames((prev) => {
        if (JSON.stringify(prev) === JSON.stringify(namesMapping)) return prev;
        return namesMapping;
      });
    } else if (fields.length === 0) {
      const initialUniId = localStorage.getItem("initialUniId");
      const initialUniName = localStorage.getItem("initialUniName");
      append({
        module_name: "",
        university_name: initialUniId || "",
        credits: "",
      });
      setUniversityNames({ 0: initialUniName || "" });
    }
  }, [watchedModules, getUniversityName, fields.length]);

  const handleUniversityInputChange = (index, value) => {
    setUniversityNames((prev) => ({ ...prev, [index]: value }));

    const foundUni = mappedUniOptions.find(
      (u) => u.uni_name.toLowerCase() === value.trim().toLowerCase()
    );

    setValue(
      `${name}.${index}.university_name`,
      foundUni ? foundUni.id : value,
      { shouldValidate: true, shouldDirty: true }
    );

    setShowSuggestions((prev) => ({ ...prev, [index]: value.length > 0 }));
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

    append({
      module_name: "",
      university_name: prevUniId,
      credits: "",
    });

    setUniversityNames((prev) => ({
      ...prev,
      [nextIndex]: prevUniName,
    }));
  };

  return (
    <div style={{ marginTop: "70px", marginBottom: "20px" }}>
      <div className="CRFModule2-container">
        <div>{t("MODULE_TITEL")}</div>
        <div>{t("UNI_NAME")}</div>
        <div>{t("CREDITS")}</div>
      </div>
      <div className="line"></div>

      {fields.map((item, index) => {
        const currentDisplayValue = universityNames[index] || "";

        const filteredUnis =
          mappedUniOptions?.filter(
            (uni) =>
              currentDisplayValue &&
              uni.uni_name
                .toLowerCase()
                .includes(currentDisplayValue.toLowerCase())
          ) || [];

        return (
          <div className="dynamic-input" key={item.id}>
            {/* Module Name Field */}
            <div style={{ marginRight: "20px" }}>
              <input
                className={`dynamic-input-element ${
                  getFieldError(index, "module_name") ? "invalid-input" : ""
                }`}
                placeholder={t("MODULE_NAME")}
                {...register(`${name}.${index}.module_name`, {
                  required: t("MODULE_NAME_REQUIRED"),
                })}
              />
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
                onBlur={() => {
                  setTimeout(
                    () =>
                      setShowSuggestions((prev) => ({
                        ...prev,
                        [index]: false,
                      })),
                    200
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
                      onClick={() => handleSuggestionSelect(index, option)}
                      style={{ cursor: "pointer" }}
                    >
                      {option.uni_name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Credits Field */}
            <div style={{ marginRight: "20px" }}>
              <input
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
                  style={{ cursor: "pointer", height: "90%", marginTop: "2px" }}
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
