import React, { useEffect } from "react";
import { useFormContext, useFieldArray, Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import "./Module.css";

const AddModules = ({ name }) => {
  const { control } = useFormContext();
  const { t } = useTranslation();
  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  return (
    <div style={{ marginTop: "70px" }}>
      <div className="CRFModule2-container">
        <div>{t("MODULE_TITEL")}</div>
        <div>{t("UNI_NAME")}</div>
        <div>{t("CREDITS")}</div>
      </div>
      <div className="line"></div>
      {fields.map((item, index) => (
        <div className="dynamic-input" key={item.id}>
          <Controller
            name={`${name}.${index}.moduleTitle`}
            control={control}
            render={({ field }) => (
              <input
                {...field}
                className="dynamic-input-element"
                placeholder={t("MODULE_NAME")}
              />
            )}
          />
          <Controller
            name={`${name}.${index}.nameOfTheUniversity`}
            control={control}
            render={({ field }) => (
              <input
                {...field}
                className="dynamic-input-element"
                placeholder="Sonstige"
              />
            )}
          />
          <Controller
            name={`${name}.${index}.credits`}
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="number"
                min="0"
                className="dynamic-input-element"
                placeholder={t("NO_OF_CREDITS")}
              />
            )}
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
            append({ moduleTitle: "", nameOfTheUniversity: "", credits: "" })
          }
          style={{ marginTop: "40px" }}
        >
          {t("ADD_MODULE")}
        </button>
      </div>
    </div>
  );
};

export default AddModules;
