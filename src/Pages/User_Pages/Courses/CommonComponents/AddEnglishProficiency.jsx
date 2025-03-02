import React from "react";
import { useFormContext, Controller, useWatch } from "react-hook-form";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";
import { useTranslation } from "react-i18next";
import { getEnglishProficiency } from "../../../../Apis/User_Apis/CommonDataApplicants_APIs";
import { useQuery } from "@tanstack/react-query";

const AddEnglishProficiency = ({
  application_form_id,
  index,
  options = [],
}) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const { t, i18n } = useTranslation();

  // Watch the current value from the form state for this field.
  const currentValue = useWatch({
    name: `english_proficiency.${index}`,
    control,
  });

  // Get the options via API (if options prop is not provided)
  const { data: apiResponse } = useQuery({
    queryKey: ["english_proficiency", application_form_id, index],
    queryFn: () => getEnglishProficiency(application_form_id),
    enabled: !!application_form_id,
  });

  // Use passed-in options if available; otherwise, fall back to API options.
  const proficiencyOptions =
    options && options.length > 0 ? options : apiResponse?.data || [];

  return (
    <div style={{ marginTop: "90px" }}>
      <p style={{ fontSize: "35px", fontWeight: "bold", marginBottom: "20px" }}>
        {t("LANGUAGE_KNOWN")}: {t("ENGLISH")}
      </p>
      <div className="line"></div>
      <div className="form-group" style={{ marginTop: "40px" }}>
        <label>{t("ENGLISH_LEVEL")}</label>
        <Controller
          name={`english_proficiency.${index}`}
          control={control}
          defaultValue=""
          render={({ field }) => (
            <select
              {...field}
              // Override the value with the watched value so that changes in form state are reflected.
              value={currentValue || ""}
              id={`englishSelect_${index}`}
              style={{
                backgroundColor: errors?.english_proficiency?.[index]
                  ? "#F8E4E4"
                  : "white",
                border: errors?.english_proficiency?.[index]
                  ? "3px solid #a94442"
                  : "2.5px solid #696969",
                padding: "8px",
                borderRadius: "4px",
              }}
              aria-invalid={
                errors?.english_proficiency?.[index] ? "true" : "false"
              }
            >
              <option value="">{t("PLEASE_SELECT")}</option>
              {proficiencyOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {i18n.language === "de" ? option.name_de : option.name_en}
                </option>
              ))}
            </select>
          )}
        />
        {errors?.english_proficiency?.[index] && (
          <p style={{ color: "#a94442", marginTop: "5px" }} role="alert">
            {errors.english_proficiency[index].message}
          </p>
        )}
      </div>
    </div>
  );
};

export default AddEnglishProficiency;
