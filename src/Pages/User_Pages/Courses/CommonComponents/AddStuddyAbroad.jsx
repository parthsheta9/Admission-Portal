import React, { useState, useEffect } from "react";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useCountryData } from "../../../../contexts/CountryData";
import { useUniversityData } from "../../../../contexts/UniversityData";
import { useIndDepTrainingData } from "../../../../contexts/IndDepTrainingData";

const AddStuddyAbroad = ({ name, isReadOnly }) => {
  const { control, register, setValue, watch, reset } = useFormContext();
  const { t } = useTranslation();
  const { mappedCountryOptions, countryList } = useCountryData();
  const { mappedIndOptions, indList, depList, mapFieldValues } =
    useIndDepTrainingData();
  const { mappedUniOptions } = useUniversityData();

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
        duration: "",
        uniName: "",
        faculty: "",
        city: "",
        country: "",
        studyType: "",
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
    }
  }, [fields, countryList, depList, indList, mapFieldValues, setValue, name]);
  return (
    <div style={{ marginTop: "90px" }}>
      <b style={{ fontSize: "35px" }}>{t("STUDY_ABROAD")}</b>
      <div className="line"></div>
      <div>
        <p
          style={{
            margin: "20px 0px 20px 0px",
            fontWeight: "bold",
            fontSize: "28px",
          }}
        >
          {t("STUDY_ABROAD_DES")}
        </p>
        <div>
          {fields.map((item, index) => (
            <div key={item.id}>
              <div style={{ padding: "0px" }} className="profile-form">
                <p
                  style={{
                    margin: "25px 0px 15px 0px",
                    fontWeight: "bold",
                    fontSize: "28px",
                  }}
                >
                  {index + 1}. {t("STUDY_ABROAD")}
                </p>
                <div className="form-group">
                  <label>{t("DURATION_IN_MONTHS")}</label>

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
                    placeholder={t("DURATION_IN_MONTHS")}
                    readOnly={isReadOnly}
                    {...register(`${name}[${index}].duration`)}
                  />

                  <label>{t("NAME_UNI")}</label>

                  <select
                    className="input-design"
                    type="text"
                    placeholder={t("NAME_UNI")}
                    disabled={isReadOnly}
                    {...register(`${name}[${index}].university_id`)}
                  >
                    <option value="">{t("PLEASE_SELECT")}</option>
                    {mappedUniOptions?.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.uni_name}
                      </option>
                    ))}
                  </select>

                  <label>{t("FACULTY")}</label>

                  <input
                    className="input-design"
                    type="text"
                    placeholder={t("FACULTY")}
                    readOnly={isReadOnly}
                    {...register(`${name}[${index}].faculty_name`)}
                  />

                  <label>{t("CITY")}</label>

                  <input
                    className="input-design"
                    type="text"
                    placeholder={t("CITY")}
                    readOnly={isReadOnly}
                    {...register(`${name}[${index}].city`)}
                  />

                  <label>{t("COUNTRY")}</label>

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

                  <label>{t("STUDY_ABROAD_TYPE")}</label>

                  <Controller
                    name={`${name}[${index}].mandatory`}
                    control={control}
                    render={({ field: { onChange, value, ...rest } }) => (
                      <select
                        className="input-design"
                        disabled={isReadOnly}
                        value={value?.toString()} // Ensure correct selection state
                        onChange={(e) => onChange(e.target.value === "true")} // ✅ Convert to boolean
                        {...rest}
                      >
                        <option value="" hidden disabled>
                          {t("PLEASE_SELECT")}
                        </option>
                        <option value="false">Voluntary</option>
                        <option value="true">Mandatory</option>
                      </select>
                    )}
                  />
                </div>
              </div>

              {index !== 0 && (
                <div className="dynamic-input-btn-container">
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="dynamic-input-btn delete-btn"
                    style={{
                      margin: "30px 65px 0px 40px",
                      height: "50px",
                      width: "420px",
                      fontSize: "22px",
                    }}
                  >
                    {t("DELETE_STUDY_ABROAD")}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
        {!isReadOnly && (
          <div className="dynamic-input-btn-container">
            <button
              type="button"
              className="dynamic-input-btn"
              style={{
                margin: "30px 65px 0px 40px",
                height: "50px",
                width: "420px",
                fontSize: "22px",
              }}
              onClick={() =>
                append({
                  duration: "",
                  uniName: "",
                  faculty: "",
                  city: "",
                  country: "",
                  studyType: "",
                })
              }
            >
              {t("ADD_STUDY_ABROAD")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddStuddyAbroad;
