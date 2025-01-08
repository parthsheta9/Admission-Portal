import React from "react";
import { useFormContext } from "react-hook-form";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";
import { useTranslation } from "react-i18next";

const AddGermanProficiency = ({ errors }) => {
  const { register } = useFormContext();
  const { t, i18n } = useTranslation();

  return (
    <div style={{ marginTop: "90px" }}>
      <p style={{ fontSize: "35px", fontWeight: "bold" }}>
        {t("LANGUAGE_KNOWN")}: {t("GERMAN")}
      </p>
      <div className="line"></div>
      <div className="form-group" style={{ marginTop: "40px" }}>
        <label>{t("GERMAN_LEVEL")} </label>
        <select
          {...register("german_proficiency", {
            validate: (value) => (value ? true : t("PART_ERROR_NORMAL")),
          })}
          style={{
            backgroundColor: errors?.german_proficiency ? "#F8E4E4" : "white",
            border: errors?.german_proficiency
              ? "3px solid #a94442"
              : "2.5px solid #696969",
          }}
          aria-invalid={errors?.german_proficiency ? "true" : "false"}
        >
          <option value="">{t("PLEASE_SELECT")}</option>
          <option value="DSH-2">DSH-2</option>
          <option value="TestDaF-TDN4">TestDaF-TDN4</option>
          <option value="Successfully completed German language course of study">
            Successfully completed German language course of study
          </option>
          <option value="Native Speaker">Native Speaker</option>
          <option value="Other">Other</option>
          <option value="No Knowledge">No Knowledge</option>
        </select>
        {errors?.german_proficiency && (
          <p style={{ color: "#a94442" }} role="alert">
            {errors?.german_proficiency.message || t("PART_ERROR_NORMAL")}
          </p>
        )}
      </div>
    </div>
  );
};

export default AddGermanProficiency;
