import React, { useEffect, useState } from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { useUniversityData } from "../../../../contexts/UniversityData";
import "./Module.css";

const AddModules = ({ name }) => {
  const { control, register, setValue, getValues } = useFormContext();
  const { t } = useTranslation();
  const { getUniversityName } = useUniversityData();
  const { fields, append, remove } = useFieldArray({ control, name });

  const initialUniId = localStorage.getItem("initialUniId");
  const initialUniName = localStorage.getItem("initialUniName");

  const { mappedUniOptions } = useUniversityData();

  // Track university names & suggestion visibility per field
  const [universityNames, setUniversityNames] = useState({});
  const [showSuggestions, setShowSuggestions] = useState({});

  useEffect(() => {
    // Check if fields are empty, and if so, set the first field with university name and ID
    if (fields.length === 0 && initialUniId) {
      append({
        module_name: "",
        university_name: initialUniId, // store the university ID in form state
        credits: "",
      });

      // Set the display name for the university in local state for the first field
      const displayName = getUniversityName(initialUniId) || "";
      setUniversityNames((prev) => ({ ...prev, 0: displayName }));
    } else if (fields.length === 0) {
      append({ module_name: "", university_name: "", credits: "" });
    }
  }, [fields.length, append, initialUniId, getUniversityName]);

  // Handle university name input change
  const handleUniversityInputChange = (index, value) => {
    setUniversityNames((prev) => ({ ...prev, [index]: value }));

    // Update the form state with the new university name (ID is still saved in form state)
    setValue(`${name}[${index}].university_name`, value, {
      shouldValidate: true,
      shouldDirty: true,
    });

    setShowSuggestions((prev) => ({ ...prev, [index]: value.length > 0 }));
  };

  // Handle university suggestion selection
  const handleSuggestionSelect = (index, option) => {
    setUniversityNames((prev) => ({ ...prev, [index]: option.uni_name }));

    // Store the university ID in the form state, not the name
    setValue(`${name}[${index}].university_name`, option.id, {
      shouldValidate: true,
      shouldDirty: true,
    });

    setShowSuggestions((prev) => ({ ...prev, [index]: false }));
  };

  // Add a new module with default university name from previous module
  const addNewModule = () => {
    const lastIndex = fields.length - 1;
    const lastValue = getValues(`${name}[${lastIndex}].university_name`);

    // Append new module with previous university ID or empty
    append({ module_name: "", university_name: lastValue || "", credits: "" });

    const newIndex = fields.length;

    // Ensure the university name of the previous module is passed to the new module
    setUniversityNames((prev) => {
      const lastUniName =
        universityNames[lastIndex] || getUniversityName(lastValue) || "";
      return {
        ...prev,
        [newIndex]: lastUniName, // Copy the name of the previous module's university
      };
    });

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
            <div style={{ marginRight: "20px" }}>
              <input
                className="dynamic-input-element"
                placeholder={t("MODULE_NAME")}
                {...register(`${name}[${index}].module_name`)}
              />
            </div>
            {/* University Input with Suggestions */}
            <div style={{ position: "relative", marginRight: "20px" }}>
              <input
                className="dynamic-input-element"
                placeholder={t("UNI_NAME")}
                value={
                  universityNames[index] ??
                  mappedUniOptions.find(
                    (uni) =>
                      uni.id === getValues(`${name}[${index}].university_name`)
                  )?.uni_name ??
                  getValues(`${name}[${index}].university_name`) ??
                  ""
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
            <div style={{ marginRight: "20px" }}>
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
            </div>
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
