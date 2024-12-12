import React from "react";
import { useTranslation } from "react-i18next";

const AddExternalActivities = ({ isReadOnly }) => {
  const { t } = useTranslation();
  return (
    <div style={{ marginTop: "40px" }}>
      <p style={{ fontSize: "22px" }}>{t("EXTERNAL_ACT_INTEREST")}</p>
      <div className="line"></div>
      <div className="form-group">
        <label>{t("EXTERNAL_ACT_INTEREST_DESC")}</label>
        <input
          style={{ width: "100%", height: "74px", justifyContent: "flex-end" }}
          type="text"
          name="input1"
          placeholder={t("EXTERNAL_ACT_INTEREST")}
          readOnly={isReadOnly}
        />
      </div>
    </div>
  );
};

export default AddExternalActivities;
