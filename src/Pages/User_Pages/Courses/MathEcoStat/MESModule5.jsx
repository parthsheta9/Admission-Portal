import React from "react";
import { useTranslation } from "react-i18next";

const MESModule5 = () => {
  const { t } = useTranslation();
  return (
    <div style={{ marginTop: "40px" }}>
      <form style={{ padding: "0px" }} className="profile-form">
        <p style={{ fontSize: "22px" }}>{t("VOCATIONAL_TRAINING")}</p>
        <div className="line"></div>

        <div className="form-group">
          <label htmlFor="typeProTraining">{t("TYPE_TRAINING")}</label>
          <input
            className="input-design"
            type="number"
            id="typeProTraining"
            placeholder={t("PLEASE_SELECT")}
          />

          <label htmlFor="trainingCompany">{t("TRAINING_COMPANY")}</label>
          <input
            className="input-design"
            type="text"
            id="trainingCompany"
            placeholder={t("TRAINING_COMPANY")}
          />

          <label htmlFor="branch">{t("BRANCH")}</label>
          <input
            className="input-design"
            type="text"
            id="branch"
            placeholder={t("PLEASE_SELECT")}
          />

          <label htmlFor="activity">{t("DEPARTMENT_ACTIVITY")}</label>
          <input
            className="input-design"
            type="text"
            id="activity"
            placeholder={t("PLEASE_SELECT")}
          />

          <label htmlFor="duration">{t("DURATION")}</label>
          <input
            className="input-design"
            type="number"
            id="duration"
            placeholder={t("DURATION")}
          />

          <label htmlFor="city">{t("CITY")}</label>
          <input
            className="input-design"
            type="text"
            id="city"
            placeholder={t("CITY")}
          />

          <label htmlFor="Country">{t("COUNTRY")}</label>
          <input
            className="input-design"
            type="text"
            id="Country"
            placeholder={t("PLEASE_SELECT")}
          />
        </div>
      </form>
    </div>
  );
};

export default MESModule5;
