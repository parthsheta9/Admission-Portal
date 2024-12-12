import React from "react";
import { useFormContext } from "react-hook-form";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";
import { useTranslation } from "react-i18next";

const CRFModule5 = ({ errors }) => {
  const { register } = useFormContext();
  const { t } = useTranslation();

  return (
    <div style={{ marginTop: "70px" }}>
      <p style={{ fontSize: "22px" }}>
        {t("LANGUAGE_KNOWN")}: {t("GERMAN")}
      </p>
      <div className="line"></div>
      <div className="form-group" style={{ marginTop: "40px" }}>
        <label>{t("GERMAN_LEVEL")} </label>
        <select
          name="selectedLanguage"
          {...register("selectedLanguage")}
          style={{
            backgroundColor: errors?.selectedLanguage ? "#F8E4E4" : "white",
            borderColor: errors?.selectedLanguage ? "#a94442" : "	#696969",
          }}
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
      </div>
    </div>
  );
};

export default CRFModule5;
