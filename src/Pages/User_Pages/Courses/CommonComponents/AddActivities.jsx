import React from "react";
import { useFormContext } from "react-hook-form";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";
import { useTranslation } from "react-i18next";

const AddActivities = ({ activitiesList = [], activitiesTextHtml = "" }) => {
  const { register } = useFormContext();
  const { t, i18n } = useTranslation();

  const safeActivitiesList = Array.isArray(activitiesList) ? activitiesList : [];

  return (
    <div style={{ marginTop: "90px" }}>
      <p style={{ fontSize: "35px", fontWeight: "bold", marginBottom: "20px" }}>
        {t("EXTERNAL_ACT_INTEREST")}
      </p>
      <div className="line"></div>
      {Boolean(activitiesTextHtml) && (
        <p
          style={{ margin: "30px 0px 30px 0px", fontSize: "22px" }}
          dangerouslySetInnerHTML={{
            __html: activitiesTextHtml || "",
          }}
        ></p>
      )}

      <div style={{ marginTop: "40px" }}>
        {safeActivitiesList.map((activity) => {
          const label =
            i18n.language === "de" ? activity?.name_de : activity?.name_en;

          return (
            <div
              key={activity?.id}
              className="form-group"
              style={{
                marginBottom: "18px",
              }}
            >
              <label>{label}</label>
              <select
                {...register(`activities.${activity.id}`)}
                defaultValue={""}
                style={{
                  backgroundColor: "white",
                  border: "2.5px solid #ccc",
                }}
              >
                <option value="">{t("PLEASE_SELECT")}</option>
                <option value="true">{t("YES")}</option>
                <option value="false">{t("NO")}</option>
              </select>
            </div>
          );
        })}
      </div>

      <div className="form-group">
        <label>{t("OTHER")}</label>
        <input
          type="text"
          placeholder={t("OTHER_ACTIVITIES")}
          {...register("activities_other")}
        />
      </div>
    </div>
  );
};

export default AddActivities;
