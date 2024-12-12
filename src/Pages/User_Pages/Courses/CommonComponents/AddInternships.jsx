import React from "react";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

const AddInternships = ({ name, isReadOnly }) => {
  const { control } = useFormContext();
  const { t } = useTranslation();

  const { fields, append, remove } = useFieldArray({
    control,
    name,
    defaultValues: [
      {
        company: "",
        branch: "",
        activity: "",
        city: "",
        country: "",
        duration: "",
        description: "",
      },
    ],
  });

  return (
    <div style={{ marginTop: "40px" }}>
      <p style={{ fontSize: "22px" }}>{t("INTERNSHIPS")}</p>
      <div className="line"></div>
      <div>
        <p style={{ marginTop: "20px" }}>{t("INTERNSHIPS_DESC")}</p>

        <div>
          {fields.map((item, index) => (
            <div
              key={item.id}
              className="profile-form"
              style={{ padding: "0px" }}
            >
              <p style={{ marginTop: "15px", fontWeight: "bold" }}>
                {index + 1}. {t("INTERNSHIP")}
              </p>
              <div className="form-group">
                <label htmlFor="{`internships.${index}.company`}">
                  {t("COMPANY_NAME")}
                </label>
                <Controller
                  name={`internships.${index}.company`}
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

                <label htmlFor={`internships.${index}.branch`}>
                  {t("BRANCH")}
                </label>
                <Controller
                  name={`internships.${index}.branch`}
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

                <label htmlFor={`internships.${index}.activity`}>
                  {t("DEPARTMENT_ACTIVITY")}
                </label>
                <Controller
                  name={`internships.${index}.activity`}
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

                <label htmlFor={`internships.${index}.city`}>{t("CITY")}</label>
                <Controller
                  name={`internships.${index}.city`}
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      className="input-design"
                      type="text"
                      placeholder={t("CITY")}
                      readOnly={isReadOnly}
                    />
                  )}
                />

                <label htmlFor={`internships.${index}.country`}>
                  {t("COUNTRY")}
                </label>
                <Controller
                  name={`internships.${index}.country`}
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

                <label htmlFor={`internships.${index}.duration`}>
                  {t("DURATION")}
                </label>
                <Controller
                  name={`internships.${index}.duration`}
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

                <label htmlFor={`internships.${index}.description`}>
                  {t("ACTIVITY_DESCRIPTION")}
                </label>
                <Controller
                  name={`internships.${index}.description`}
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
                      style={{ height: "50px" }}
                    >
                      {t("DELETE_INTERNSHIP")}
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
                onClick={() =>
                  append({
                    company: "",
                    branch: "",
                    activity: "",
                    city: "",
                    country: "",
                    duration: "",
                    description: "",
                  })
                }
              >
                {t("ADD_INTERNSHIP")}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddInternships;
