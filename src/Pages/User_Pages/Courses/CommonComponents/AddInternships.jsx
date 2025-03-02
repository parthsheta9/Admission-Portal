import React, { useEffect, useState } from "react";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useCountryData } from "../../../../contexts/CountryData";
import { useIndDepTrainingData } from "../../../../contexts/IndDepTrainingData";

const AddInternships = ({ name, isReadOnly }) => {
  const { control, register, setValue, watch, reset } = useFormContext();
  const { t } = useTranslation();
  const { mappedCountryOptions, countryList } = useCountryData();
  const {
    mappedIndOptions,
    mappedDepOptions,
    depList,
    indList,
    mapFieldValues,
  } = useIndDepTrainingData();

  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  useEffect(() => {
    const defaultValues = watch(name);
    if (fields.length === 0 && defaultValues?.length > 0) {
      reset({ [name]: defaultValues }); // ✅ Set values without appending multiple times
    } else if (fields.length === 0) {
      append({
        company_name: "",
        industry_id: "",
        department_id: "",
        city: "",
        country_id: "",
        duration: "",
        description: "",
      });
    }
  }, [watch, name, fields.length, append, reset]);

  useEffect(() => {
    if (fields.length) {
      mapFieldValues(
        fields,
        countryList,
        "country_id",
        "country_id",
        setValue,
        name
      );
      mapFieldValues(
        fields,
        depList,
        "department_id",
        "department_id",
        setValue,
        name
      );
      mapFieldValues(
        fields,
        indList,
        "industry_id",
        "branch_id",
        setValue,
        name
      );

      console.log("indList", indList);
    }
  }, [fields, countryList, depList, indList, mapFieldValues, setValue, name]);

  return (
    <div style={{ marginTop: "90px" }}>
      <b style={{ fontSize: "35px" }}>{t("INTERNSHIPS")}</b>
      <div className="line"></div>
      <div>
        <p style={{ margin: "40px 0px 40px 0px" }}>{t("INTERNSHIPS_DESC")}</p>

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
                {index + 1}. {t("INTERNSHIP")}
              </p>
              <div className="form-group">
                <label htmlFor="{`internships.${index}.company`}">
                  {t("COMPANY_NAME")}
                </label>
                <input
                  className="input-design"
                  type="text"
                  placeholder={t("COMPANY_NAME")}
                  readOnly={isReadOnly}
                  {...register(`${name}[${index}].company_name`)}
                />

                <label htmlFor={`internships.${index}.branch`}>
                  {t("BRANCH")}
                </label>

                <select
                  className="input-design"
                  type="text"
                  disabled={isReadOnly}
                  {...register(`${name}[${index}].industry_id`)}
                >
                  <option value="">{t("PLEASE_SELECT")}</option>
                  {mappedIndOptions?.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.ind_name}
                    </option>
                  ))}
                </select>

                <label htmlFor={`internships.${index}.department`}>
                  {t("DEPARTMENT_ACTIVITY")}
                </label>

                <select
                  className="input-design"
                  type="text"
                  disabled={isReadOnly}
                  {...register(`${name}[${index}].department_id`)}
                >
                  <option value="">{t("PLEASE_SELECT")}</option>
                  {mappedDepOptions?.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.dep_name}
                    </option>
                  ))}
                </select>

                <label htmlFor={`internships.${index}.city`}>{t("CITY")}</label>

                <input
                  className="input-design"
                  type="text"
                  placeholder={t("CITY")}
                  readOnly={isReadOnly}
                  {...register(`${name}[${index}].city`)}
                />

                <label htmlFor={`internships.${index}.country`}>
                  {t("COUNTRY")}
                </label>

                <select
                  id={`internships.${index}.country`}
                  className="input"
                  disabled={isReadOnly}
                  {...register(`${name}[${index}].country_id`)}
                >
                  <option value="">{t("PLEASE_SELECT")}</option>
                  {mappedCountryOptions?.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.country_name}
                    </option>
                  ))}
                </select>

                <label htmlFor={`internships.${index}.duration`}>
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
                  {...register(`${name}[${index}].duration`)}
                />

                <label htmlFor={`internships.${index}.description`}>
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
                  {...register(`${name}[${index}].description`)}
                />
                {!isReadOnly && index !== 0 && (
                  <div className="delete-button-wrapper">
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="dynamic-input-element delete-btn"
                      style={{
                        height: "50px",
                        width: "300px",
                        margin: "30px 65px 0px 40px",
                        fontSize: "22px",
                      }}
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
                style={{
                  height: "50px",
                  width: "300px",
                  margin: "30px 65px 0px 40px",
                  fontSize: "22px",
                }}
                className="dynamic-input-btn"
                onClick={() =>
                  append({
                    company_name: "",
                    industry_id: "",
                    department_id: "",
                    city: "",
                    country_id: "",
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
