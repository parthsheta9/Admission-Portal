import React, { useEffect } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useIndDepTrainingData } from "../../../../contexts/IndDepTrainingData";
import { useCountryData } from "../../../../contexts/CountryData";

const AddWorkExperiences = ({ name1, name2, isReadOnly }) => {
  const { control, register, watch, setValue, reset } = useFormContext();
  const { mappedCountryOptions, countryList } = useCountryData();

  const {
    mappedIndOptions,
    mappedDepOptions,
    mappedTrainingOptions,
    depList,
    indList,
    mapFieldValues,
  } = useIndDepTrainingData();

  const { t } = useTranslation();
  const { fields, append, remove } = useFieldArray({
    control,
    name: name2,
  });

  useEffect(() => {
    const trainingData = watch(name1);
    if (
      !trainingData ||
      Object.values(trainingData).every((val) => val === "")
    ) {
      setValue(name1, {
        type_id: "",
        company_name: "",
        industry_id: "",
        department_id: "",
        duration: "",
        city: "",
        country_id: "",
      });
    }
  }, [watch, name1, setValue]);

  useEffect(() => {
    const defaultValues = watch(name2);
    if (fields.length === 0 && defaultValues?.length > 0) {
      reset({ [name2]: defaultValues }); // ✅ Set values without appending multiple times
    } else if (fields.length === 0) {
      append({
        company_name: "",
        industry_id: "",
        department_id: "",
        duration: "",
        description: "",
        city: "",
        country_id: "",
      });
    }
  }, [watch, name2, fields.length, append, reset]);

  useEffect(() => {
    if (fields.length) {
      mapFieldValues(
        fields,
        depList,
        "department_id",
        "department_id",
        setValue,
        name2
      );
      mapFieldValues(
        fields,
        indList,
        "industry_id",
        "industry_id",
        setValue,
        name2
      );
    }
  }, [fields, depList, indList, mapFieldValues, setValue, name2]);

  return (
    <div style={{ marginTop: "90px" }}>
      <div>
        <div className="profile-form" style={{ padding: "0px" }}>
          <p
            style={{ marginTop: "15px", fontSize: "35px", fontWeight: "bold" }}
          >
            {t("PRO_TRAINING")}
          </p>
          <div className="line"></div>
          <div className="form-group">
            <label htmlFor={`training.type`}>{t("TYPE_TRAINING")}</label>

            <select
              disabled={isReadOnly}
              placeholder={t("PLEASE_SELECT")}
              {...register(`${name1}.type_id`)}
            >
              <option value="">{t("PLEASE_SELECT")}</option>
              {mappedTrainingOptions?.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.training_name}
                </option>
              ))}
            </select>

            <label htmlFor={`training.company`}>{t("COMPANY_NAME")}</label>

            <input
              className="input-design"
              type="text"
              placeholder={t("COMPANY_NAME")}
              readOnly={isReadOnly}
              {...register(`${name1}.company_name`)}
            />

            <label htmlFor={`training.branch`}>{t("BRANCH")}</label>

            <select
              className="input-design"
              type="text"
              disabled={isReadOnly}
              placeholder={t("PLEASE_SELECT")}
              {...register(`${name1}.industry_id`)}
            >
              <option value="">{t("PLEASE_SELECT")}</option>
              {mappedIndOptions?.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.ind_name}
                </option>
              ))}
            </select>

            <label htmlFor={`training.activity`}>
              {t("DEPARTMENT_ACTIVITY")}
            </label>

            <select
              className="input-design"
              type="text"
              placeholder={t("PLEASE_SELECT")}
              disabled={isReadOnly}
              {...register(`${name1}.department_id`)}
            >
              <option value="">{t("PLEASE_SELECT")}</option>
              {mappedDepOptions?.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.dep_name}
                </option>
              ))}
            </select>

            <label htmlFor={`training.duration`}>{t("DURATION")}</label>

            <input
              className="input-design"
              type="number"
              onKeyDown={(e) => {
                if (
                  e.key === "e" ||
                  e.key === "E" ||
                  e.key === "+" ||
                  e.key === "-"
                ) {
                  e.preventDefault();
                }
              }}
              onInput={(e) =>
                (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
              }
              placeholder={t("DURATION")}
              readOnly={isReadOnly}
              {...register(`${name1}.duration`)}
            />

            <label htmlFor={`training.city`}>{t("CITY")}</label>
            <input
              className="input-design"
              type="text"
              placeholder={t("CITY")}
              readOnly={isReadOnly}
              {...register(`${name1}.city`)}
            />

            <label htmlFor={`training.country`}>{t("COUNTRY")}</label>

            <select
              className="input-design"
              type="text"
              placeholder={t("PLEASE_SELECT")}
              disabled={isReadOnly}
              {...register(`${name1}.country_id`)}
            >
              <option value="">{t("PLEASE_SELECT")}</option>
              {mappedCountryOptions?.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.country_name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ margin: "60px 0px 30px 0px" }}>
          <b style={{ fontSize: "35px" }}>{t("PRO_EXPERIENCE_OUT_TRAINING")}</b>
          <div className="line"></div>
        </div>
        <div>
          {fields.map((item, index) => (
            <div
              key={item.id}
              className="profile-form"
              style={{ padding: "0px" }}
            >
              <p
                style={{
                  margin: "25px 0px 15px 0px",
                  fontWeight: "bold",
                  fontSize: "28px",
                }}
              >
                {index + 1}. {t("PRO_EXPERIENCE")}
              </p>
              <div className="form-group">
                <label htmlFor={`workExperience.${index}.company`}>
                  {t("COMPANY_NAME")}
                </label>

                <input
                  className="input-design"
                  type="text"
                  placeholder={t("COMPANY_NAME")}
                  readOnly={isReadOnly}
                  {...register(`${name2}[${index}].company_name`)}
                />

                <label htmlFor={`workExperience.${index}.branch`}>
                  {t("BRANCH")}
                </label>

                <select
                  className="input-design"
                  type="text"
                  disabled={isReadOnly}
                  placeholder={t("PLEASE_SELECT")}
                  {...register(`${name2}[${index}].industry_id`)}
                >
                  <option value="">{t("PLEASE_SELECT")}</option>
                  {mappedIndOptions?.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.ind_name}
                    </option>
                  ))}
                </select>

                <label htmlFor={`workExperience.${index}.activity`}>
                  {t("DEPARTMENT_ACTIVITY")}
                </label>

                <select
                  className="input-design"
                  type="text"
                  placeholder={t("PLEASE_SELECT")}
                  disabled={isReadOnly}
                  {...register(`${name2}[${index}].department_id`)}
                >
                  <option value="">{t("PLEASE_SELECT")}</option>
                  {mappedDepOptions?.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.dep_name}
                    </option>
                  ))}
                </select>

                <label htmlFor={`workExperience.${index}.duration`}>
                  {t("DURATION")}
                </label>

                <input
                  className="input-design"
                  type="number"
                  onKeyDown={(e) => {
                    if (
                      e.key === "e" ||
                      e.key === "E" ||
                      e.key === "+" ||
                      e.key === "-"
                    ) {
                      e.preventDefault();
                    }
                  }}
                  onInput={(e) =>
                    (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
                  }
                  placeholder={t("DURATION")}
                  readOnly={isReadOnly}
                  {...register(`${name2}[${index}].duration`)}
                />

                <label htmlFor={`workExperience.${index}.description`}>
                  {t("ACTIVITY_DESCRIPTION")}
                </label>

                <input
                  style={{
                    width: "100%",
                    height: "100px",
                    padding: "20px",
                    boxSizing: "border-box",
                  }}
                  placeholder={t("ACTIVITY_DESCRIPTION")}
                  readOnly={isReadOnly}
                  {...register(`${name2}[${index}].description`)}
                />

                {!isReadOnly && index !== 0 && (
                  <div className="delete-button-wrapper">
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="dynamic-input-element delete-btn"
                      style={{
                        marginRight: "65px",
                        height: "50px",
                        width: "390px",
                        fontSize: "22px",
                        marginLeft: "40px",
                      }}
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
                  margin: "30px 65px 0px 40px",
                  height: "50px",
                  width: "390px",
                  fontSize: "22px",
                }}
                onClick={() =>
                  append({
                    company_name: "",
                    industry_id: "",
                    department_id: "",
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
    </div>
  );
};

export default AddWorkExperiences;
