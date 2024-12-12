import React from "react";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

const AddStuddyAbroad = ({ name, isReadOnly }) => {
  const { control } = useFormContext();
  const { t } = useTranslation();
  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  return (
    <div style={{ marginTop: "40px" }}>
      <p style={{ fontSize: "22px" }}>{t("STUDY_ABROAD")}</p>
      <div className="line"></div>
      <div>
        <p style={{ marginTop: "20px" }}>{t("STUDY_ABROAD_DES")}</p>
        <div>
          {fields.map((item, index) => (
            <div key={item.id}>
              <div style={{ padding: "0px" }} className="profile-form">
                <p style={{ marginTop: "15px", fontWeight: "bold" }}>
                  {index + 1}. {t("STUDY_ABROAD")}
                </p>
                <div className="form-group">
                  <label>{t("DURATION_IN_MONTHS")}</label>
                  <Controller
                    name={`studyAbroad.${index}.duration`}
                    control={control}
                    render={({ field }) => (
                      <input
                        {...field}
                        className="input-design"
                        type="number"
                        placeholder={t("DURATION_IN_MONTHS")}
                        readOnly={isReadOnly}
                      />
                    )}
                  />

                  <label>{t("NAME_UNI")}</label>
                  <Controller
                    name={`studyAbroad.${index}.uniName`}
                    control={control}
                    render={({ field }) => (
                      <input
                        {...field}
                        className="input-design"
                        type="text"
                        placeholder={t("NAME_UNI")}
                        readOnly={isReadOnly}
                      />
                    )}
                  />

                  <label>{t("FACULTY")}</label>
                  <Controller
                    name={`studyAbroad.${index}.faculty`}
                    control={control}
                    render={({ field }) => (
                      <input
                        {...field}
                        className="input-design"
                        type="text"
                        placeholder={t("FACULTY")}
                        readOnly={isReadOnly}
                      />
                    )}
                  />

                  <label>{t("CITY")}</label>
                  <Controller
                    name={`studyAbroad.${index}.city`}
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

                  <label>{t("COUNTRY")}</label>
                  <Controller
                    name={`studyAbroad.${index}.country`}
                    control={control}
                    render={({ field }) => (
                      <input
                        {...field}
                        className="input-design"
                        type="text"
                        placeholder={t("COUNTRY")}
                        readOnly={isReadOnly}
                      />
                    )}
                  />

                  <label>{t("STUDY_ABROAD_TYPE")}</label>
                  <Controller
                    name={`studyAbroad.${index}.studyType`}
                    control={control}
                    render={({ field }) => (
                      <select
                        {...field}
                        className="input-design"
                        disabled={isReadOnly}
                      >
                        <option value="">{t("PLEASE_SELECT")}</option>
                        <option value="Voluntary">Voluntary</option>
                        <option value="Mandatory">Mandatory</option>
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
                      width: "220px",
                      height: "50px",
                      marginTop: "40px",
                      fontSize: "20px",
                    }}
                  >
                    {t("DELETE_STUDY_ABROAD")}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <button
            className="dynamic-input-btn"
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
            style={{
              marginTop: "40px",
            }}
          >
            {t("ADD_STUDY_ABROAD")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddStuddyAbroad;
