import React from "react";
import { useFormContext } from "react-hook-form";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";
import { useTranslation } from "react-i18next";
import { getEnglishProficiency } from "../../../../Apis/User_Apis/CommonDataApplicants_APIs";
import { useQuery } from "@tanstack/react-query";

const AddEnglishProficiency = ({}) => {
  const {
    register,
    formState: { errors },
    watch,
  } = useFormContext(); // Get errors from form context
  const { t } = useTranslation();

  const {
    data: englishProficiencyDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["english_proficiency"],
    queryFn: getEnglishProficiency,
  });

  const selectedValue = watch(`english_proficiency`, "");
  return (
    <div style={{ marginTop: "90px" }}>
      <p style={{ fontSize: "35px", fontWeight: "bold", marginBottom: "20px" }}>
        {t("LANGUAGE_KNOWN")}: {t("ENGLISH")}
      </p>
      <div className="line"></div>
      <div className="form-group" style={{ marginTop: "40px" }}>
        <label>{t("ENGLISH_LEVEL")} </label>
        <select
          {...register(`english_proficiency`, {
            required: t("PART_ERROR_NORMAL"),
          })}
          value={selectedValue}
          style={{
            backgroundColor: errors?.english_proficiency ? "#F8E4E4" : "white",
            border: errors?.english_proficiency
              ? "3px solid #a94442"
              : "2.5px solid #696969",
            padding: "8px",
            borderRadius: "4px",
          }}
          aria-invalid={errors?.english_proficiency ? "true" : "false"}
        >
          <option value="">{t("PLEASE_SELECT")}</option>
          {englishProficiencyDataResponse?.data?.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>
        {errors?.english_proficiency && (
          <p style={{ color: "#a94442", marginTop: "5px" }} role="alert">
            {errors.english_proficiency?.message}
          </p>
        )}
      </div>
    </div>
  );
};

export default AddEnglishProficiency;
