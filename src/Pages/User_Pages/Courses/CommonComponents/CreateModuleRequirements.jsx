// CreateModuleRequirements.js

import React from "react";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

const CreateModuleRequirements = ({
  data,
  errors,
  prefix = "default",
  reqIndex,
}) => {
  // Access the form context (includes register, watch, etc.)
  const { register } = useFormContext();
  const { t, i18n } = useTranslation();

  // Build field names
  const requirementField = `${prefix}_accepted`;
  const partField = `${prefix}_part_accepted`;
  const subPartField = `${prefix}_sub_part_accepted`;

  const validateYesOnly = (value) => {
    return value === "true" || t("PART_ERROR");
  };

  // For translating text if needed
  const getLocalizedText = (key) =>
    data[`${key}_${i18n.language}`] || data[`${key}_de`] || "";

  return (
    <div
      style={{ marginTop: "20px", display: "flex", flexDirection: "column" }}
      id={`requirement-section-${reqIndex}`}
    >
      <b>
        {reqIndex + 1}. {t("REQ_DES_1")} {getLocalizedText("name")} (
        {t("REQ_DES_2")})
      </b>
      <p
        style={{ margin: "30px 0px 30px 0px", fontSize: "22px" }}
        dangerouslySetInnerHTML={{ __html: getLocalizedText("description") }}
      ></p>

      {/* Main requirement */}
      <div
        style={{ marginTop: "40px", marginBottom: "10px" }}
        className="form-group"
      >
        <label
          style={{
            margin: "0px",
            marginBottom: "5px",
            color: "#444",
            textAlign: "left",
            lineHeight: "1.5",
            fontSize: "22px",
          }}
        >
          {getLocalizedText("name")} {""} {t("EXTEND_MINIMUM")} {data.credits}{" "}
          credits
        </label>
        <select
          defaultValue=""
          {...register(requirementField, { validate: validateYesOnly })}
          style={{
            backgroundColor: errors?.[requirementField] ? "#F8E4E4" : "white",
            border: errors?.[requirementField]
              ? "3px solid #a94442"
              : "2.5px solid #696969",
          }}
          aria-invalid={errors?.[requirementField] ? "true" : "false"}
        >
          <option value="" disabled hidden>
            {t("PLEASE_SELECT")}
          </option>
          <option value="true">{t("YES")}</option>
          <option value="false">{t("NO")}</option>
        </select>
        {errors?.[requirementField] && (
          <p style={{ color: "#a94442" }} role="alert">
            {errors[requirementField].message}
          </p>
        )}
      </div>

      {/* Part requirement */}
      {data.part_name_de && (
        <div className="form-group" style={{ marginBottom: "10px" }}>
          <label
            style={{
              marginTop: "20px",
              textAlign: "left",
              lineHeight: "1.5",
              fontSize: "22px",
            }}
          >
            {getLocalizedText("part_name")}: {""} {t("AT_LEAST")}{" "}
            {data.part_credits} credits
          </label>
          <select
            defaultValue=""
            {...register(partField, { validate: validateYesOnly })}
            style={{
              backgroundColor: errors?.[partField] ? "#F8E4E4" : "white",
              border: errors?.[requirementField]
                ? "3px solid #a94442"
                : "2.5px solid #696969",
            }}
            aria-invalid={errors?.[partField] ? "true" : "false"}
          >
            <option value="" disabled hidden>
              {t("PLEASE_SELECT")}
            </option>
            <option value="true">{t("YES")}</option>
            <option value="false">{t("NO")}</option>
          </select>

          {errors?.[partField] && (
            <p style={{ color: "#a94442" }} role="alert">
              {errors[partField].message}
            </p>
          )}
        </div>
      )}

      {/* Sub-part requirement */}
      {data.sub_part_name_de && (
        <div className="form-group" style={{ marginBottom: "10px" }}>
          <label
            style={{
              margin: "20px 0px 20px 0px",
              textAlign: "left",
              lineHeight: "1.5",
              fontSize: "22px",
            }}
          >
            {getLocalizedText("sub_part_name")}: {""} {t("AT_LEAST")}{" "}
            {data.sub_part_credits} credits
          </label>
          <select
            defaultValue=""
            {...register(subPartField, { validate: validateYesOnly })}
            style={{
              backgroundColor: errors?.[subPartField] ? "#F8E4E4" : "white",
              border: errors?.[requirementField]
                ? "3px solid #a94442"
                : "2.5px solid #696969",
            }}
            aria-invalid={errors?.[subPartField] ? "true" : "false"}
          >
            <option value="" disabled hidden>
              {t("PLEASE_SELECT")}
            </option>
            <option value="true">{t("YES")}</option>
            <option value="false">{t("NO")}</option>
          </select>
          {errors?.[subPartField] && (
            <p style={{ color: "#a94442" }} role="alert">
              {errors[subPartField].message}
            </p>
          )}
        </div>
      )}

      {/* Additional description */}
      <div style={{ marginTop: "30px", fontSize: "22px" }}>
        <p
          dangerouslySetInnerHTML={{
            __html: getLocalizedText("part_description"),
          }}
        ></p>
      </div>
    </div>
  );
};

export default CreateModuleRequirements;
