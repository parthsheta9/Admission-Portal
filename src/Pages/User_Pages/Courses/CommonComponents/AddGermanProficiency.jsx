import React from "react";
import { useFormContext } from "react-hook-form";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";
import { useTranslation } from "react-i18next";
import { getGermanProficiency } from "../../../../Apis/User_Apis/CommonDataApplicants_APIs";
import { useQuery } from "@tanstack/react-query";

const AddGermanProficiency = ({ errors }) => {
  const { register, watch } = useFormContext();
  const { t, i18n } = useTranslation();

  const {
    data: germanProficiencyDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["german_proficiency"],
    queryFn: getGermanProficiency,
  });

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
            required: t("PART_ERROR_NORMAL"),
          })}
          style={{
            backgroundColor: errors?.german_proficiency ? "#F8E4E4" : "white",
            border: errors?.german_proficiency
              ? "3px solid #a94442"
              : "2.5px solid #696969",
          }}
          aria-invalid={errors?.german_proficiency ? "true" : "false"}
        >
          <option value="" hidden>
            {t("PLEASE_SELECT")}
          </option>
          {germanProficiencyDataResponse?.data?.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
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
