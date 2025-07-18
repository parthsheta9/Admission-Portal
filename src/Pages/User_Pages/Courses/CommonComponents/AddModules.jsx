import React, { useEffect, useState } from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useUniversityData } from "../../../../contexts/UniversityData";
import "./Module.css";

const AddModules = ({ name, Page2Data }) => {
  const { control, register, setValue, getValues } = useFormContext();
  const { t } = useTranslation();
  const { fields, append, remove } = useFieldArray({ control, name });

  const { mappedUniOptions } = useUniversityData();

  // Track university names & suggestion visibility per field
  const [universityNames, setUniversityNames] = useState({});
  const [showSuggestions, setShowSuggestions] = useState({});

  useEffect(() => {
    if (fields.length === 0) {
      append({ module_name: "", university_name: "", credits: "" });
    }
  }, [fields.length, append]);

  const handleUniversityInputChange = (index, value) => {
    setUniversityNames((prev) => ({ ...prev, [index]: value }));

    setValue(`${name}[${index}].university_name`, value, {
      shouldValidate: true,
      shouldDirty: true,
    });

    setShowSuggestions((prev) => ({ ...prev, [index]: value.length > 0 }));
  };

  const handleSuggestionSelect = (index, option) => {
    console.log("Selected Uni Option:", option); // ✅ Debugging

    setUniversityNames((prev) => ({ ...prev, [index]: option.uni_name }));

    // ✅ Store the ID in the form state, not the name!
    setValue(`${name}[${index}].university_name`, option.id, {
      shouldValidate: true,
      shouldDirty: true,
    });

    setShowSuggestions((prev) => ({ ...prev, [index]: false }));
  };

  const addNewModule = () => {
    const lastIndex = fields.length - 1;
    // get last selected university id or name
    const lastValue = getValues(`${name}[${lastIndex}].university_name`);
    // Append new with lastValue as default
    append({ module_name: "", university_name: lastValue || "", credits: "" });
    const newIndex = fields.length;
    setUniversityNames((prev) => ({
      ...prev,
      [newIndex]:
        // if lastValue is an ID, map to name
        mappedUniOptions.find((uni) => String(uni.id) === String(lastValue))
          ?.uni_name ||
        lastValue ||
        "",
    }));
    setShowSuggestions((prev) => ({ ...prev, [newIndex]: false }));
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
        // Always get the latest university name from state or form values
        const currentUniversityName =
          universityNames[index] ??
          getValues(`${name}[${index}].university_name`) ??
          "";

        // Filter university suggestions based on input
        const filteredUnis =
          mappedUniOptions?.filter(
            (uni) =>
              currentUniversityName &&
              uni.uni_name
                .toLowerCase()
                .includes(currentUniversityName.toLowerCase())
          ) || [];

        return (
          <div className="dynamic-input" key={item.id}>
            <input
              className="dynamic-input-element"
              placeholder={t("MODULE_NAME")}
              {...register(`${name}[${index}].module_name`)}
            />

            {/* University Input with Suggestions */}
            <div style={{ position: "relative" }}>
              <input
                className="dynamic-input-element"
                placeholder="Sonstige"
                value={
                  universityNames[index] ??
                  mappedUniOptions.find(
                    (uni) =>
                      uni.id === getValues(`${name}[${index}].university_name`)
                  )?.uni_name ?? // ✅ Convert ID to name
                  getValues(`${name}[${index}].university_name`) ??
                  "" // Fallback to existing input
                }
                onChange={(e) =>
                  handleUniversityInputChange(index, e.target.value)
                }
                onFocus={() =>
                  setShowSuggestions((prev) => ({ ...prev, [index]: true }))
                }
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

            <input
              type="number"
              onKeyDown={(e) =>
                ["e", "E", "+", "-"].includes(e.key) && e.preventDefault()
              }
              min="0"
              className="dynamic-input-element"
              placeholder={t("NO_OF_CREDITS")}
              {...register(`${name}[${index}].credits`)}
            />

            {index === 0 ? (
              <button
                type="button"
                style={{ minWidth: "85.59px" }}
                className="dynamic-input-element "
                disabled
              >
                -
              </button>
            ) : (
              <button
                type="button"
                className="dynamic-input-element delete-btn"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  remove(index);
                  setUniversityNames((prev) => {
                    const updated = { ...prev };
                    delete updated[index];
                    return updated;
                  });
                  setShowSuggestions((prev) => {
                    const updated = { ...prev };
                    delete updated[index];
                    return updated;
                  });
                  const updatedFormData = getValues();
                  Page2Data(updatedFormData, false);
                }}
              >
                Delete
              </button>
            )}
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
