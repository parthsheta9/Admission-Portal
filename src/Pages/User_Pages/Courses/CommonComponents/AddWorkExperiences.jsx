import React from "react";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

const AddWorkExperiences = ({ name, isReadOnly }) => {
  const { control } = useFormContext();
  const { t } = useTranslation();
  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  return (
    <div style={{ marginTop: "40px" }}>
      <p style={{ fontSize: "22px" }}>{t("PRO_EXPERIENCE_OUT_TRAINING")}</p>
      <div className="line"></div>
      <div>
        {fields.map((item, index) => (
          <div
            key={item.id}
            className="profile-form"
            style={{ padding: "0px" }}
          >
            <p style={{ marginTop: "15px", fontWeight: "bold" }}>
              {index + 1}. {t("PRO_EXPERIENCE")}
            </p>
            <div className="form-group">
              <label htmlFor={`workExperience.${index}.company`}>
                {t("COMPANY_NAME")}
              </label>
              <Controller
                name={`workExperience.${index}.company`}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    className="input-design"
                    type="text"
                    placeholder={t("COMPANY_NAME")}
                    readOnly={isReadOnly}
                  />
                )}
              />

              <label htmlFor={`workExperience.${index}.branch`}>
                {t("BRANCH")}
              </label>
              <Controller
                name={`workExperience.${index}.branch`}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    className="input-design"
                    type="text"
                    placeholder={t("PLEASE_SELECT")}
                    readOnly={isReadOnly}
                  />
                )}
              />

              <label htmlFor={`workExperience.${index}.activity`}>
                {t("DEPARTMENT_ACTIVITY")}
              </label>
              <Controller
                name={`workExperience.${index}.activity`}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    className="input-design"
                    type="text"
                    placeholder={t("PLEASE_SELECT")}
                    readOnly={isReadOnly}
                  />
                )}
              />

              <label htmlFor={`workExperience.${index}.duration`}>
                {t("DURATION")}
              </label>
              <Controller
                name={`workExperience.${index}.duration`}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    className="input-design"
                    type="number"
                    placeholder={t("DURATION")}
                    readOnly={isReadOnly}
                  />
                )}
              />

              <label htmlFor={`workExperience.${index}.description`}>
                {t("ACTIVITY_DESCRIPTION")}
              </label>
              <Controller
                name={`workExperience.${index}.description`}
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    style={{
                      width: "100%",
                      height: "100px",
                      padding: "20px",
                      boxSizing: "border-box",
                    }}
                    placeholder={t("ACTIVITY_DESCRIPTION")}
                    readOnly={isReadOnly}
                  />
                )}
              />

              {!isReadOnly && index !== 0 && (
                <div className="delete-button-wrapper">
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="dynamic-input-element delete-btn"
                  >
                    {t("DELETE_PRO_EXP")}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {!isReadOnly && (
          <div className="dynamic-input-btn-container">
            <button
              type="button"
              className="dynamic-input-btn"
              style={{
                marginRight: "65px",

                marginLeft: "40px",
              }}
              onClick={() =>
                append({
                  company: "",
                  branch: "",
                  activity: "",
                  duration: "",
                  description: "",
                })
              }
            >
              {t("ADD_PRO_EXP")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddWorkExperiences;
