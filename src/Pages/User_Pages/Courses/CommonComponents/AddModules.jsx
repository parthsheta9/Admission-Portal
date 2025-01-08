import React, { useEffect } from "react";
import { useFormContext, useFieldArray, Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import "./Module.css";

const AddModules = ({ name }) => {
  const { control, register } = useFormContext();
  const { t } = useTranslation();
  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  useEffect(() => {
    if (fields.length === 0) {
      append({ module_name: "", university__name: "", credits: null });
    }
  }, [fields.length, append]);

  return (
    <div style={{ marginTop: "70px", marginBottom: "20px" }}>
      <div className="CRFModule2-container">
        <div>{t("MODULE_TITEL")}</div>
        <div>{t("UNI_NAME")}</div>
        <div>{t("CREDITS")}</div>
      </div>
      <div className="line"></div>
      {fields.map((item, index) => (
        <div className="dynamic-input" key={item.id}>
          <input
            className="dynamic-input-element"
            placeholder={t("MODULE_NAME")}
            {...register(`${name}[${index}].module_name`)}
          />

          <input
            className="dynamic-input-element"
            placeholder="Sonstige"
            {...register(`${name}[${index}].university__name`)}
          />

          <input
            type="number"
            onKeyDown={(e) => {
              if (
                e.key === "e" ||
                e.key === "E" ||
                e.key === "+" ||
                e.key === "-"
              ) {
                e.preventDefault();
              }
            }}
            onInput={(e) =>
              (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
            }
            min="0"
            className="dynamic-input-element"
            placeholder={t("NO_OF_CREDITS")}
            {...register(`${name}[${index}].credits`)}
          />

          {index === 0 ? (
            <button
              style={{ maxWidth: "100%" }}
              type="button"
              className="dynamic-input-element"
              disabled
            >
              -
            </button>
          ) : (
            <button
              type="button"
              className="dynamic-input-element delete-btn"
              onClick={() => remove(index)}
            >
              Delete
            </button>
          )}
        </div>
      ))}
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
          onClick={() =>
            append({ module_name: "", university__name: "", credits: null })
          }
          style={{
            margin: "40px 65px 0px 40px",
            width: "240px",
            height: "50px",
            fontSize: "22px",
          }}
        >
          {t("ADD_MODULE")}
        </button>
      </div>
    </div>
  );
};

export default AddModules;
