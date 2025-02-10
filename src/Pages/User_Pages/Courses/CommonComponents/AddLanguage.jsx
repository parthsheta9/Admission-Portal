import React, { useEffect } from "react";
import { useFormContext, useFieldArray, Controller } from "react-hook-form";
import { useTranslation } from "react-i18next";
import "./Module.css";

const AddLanguage = ({ name }) => {
  const { control, register } = useFormContext();
  const { t } = useTranslation();
  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  useEffect(() => {
    if (fields.length === 0) {
      append({ name: "", level: "", certificate: "" });
    }
  }, [fields.length, append]);

  return (
    <div style={{ marginTop: "70px" }}>
      <div className="CRFModule2-container">
        <div>{t("LANGUAGE")}</div>
        <div>{t("LANGUAGE_LEVEL")}</div>
        <div>{t("PROOF_CERTIFICATE")}</div>
      </div>
      <div className="line"></div>
      {fields.map((item, index) => (
        <div className="dynamic-input" key={item.id}>
          <input
            className="dynamic-input-element"
            placeholder={t("LANGUAGE_NAME")}
            {...register(`${name}[${index}].name`)}
          />

          <select
            className="dynamic-input-element"
            {...register(`${name}[${index}].level`)}
          >
            <option value="" disabled>
              {t("PLEASE_SELECT")}
            </option>
            <option value="Level 1">I (Introduction)</option>
            <option value="Level 2">II (Intermediate)</option>
            <option value="Level 3">III (Advanced)</option>
            <option value="Level 4">IV (Mother Language)</option>
          </select>

          <input
            className="dynamic-input-element"
            placeholder={t("NAME_CERTIFICATE")}
            {...register(`${name}[${index}].certificate`)}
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
            append({ language: "", languageLevel: "", proofCertificate: "" })
          }
          style={{
            margin: "40px 65px 0px 40px",
            height: "50px",
            width: "350px",
            fontSize: "22px",
          }}
        >
          {t("ADD_LANGUAGE")}
        </button>
      </div>
    </div>
  );
};

export default AddLanguage;
