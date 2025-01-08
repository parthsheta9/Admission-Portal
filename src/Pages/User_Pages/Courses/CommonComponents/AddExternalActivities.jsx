import React from "react";
import { useTranslation } from "react-i18next";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";

const AddExternalActivities = ({ name, isReadOnly }) => {
  const { control, register } = useFormContext();
  const { t } = useTranslation();
  const { fields } = useFieldArray({
    control,
    name,
  });

  return (
    <div style={{ marginTop: "90px" }}>
      <b style={{ fontSize: "35px" }}>{t("EXTERNAL_ACT_INTEREST")}</b>
      <div className="line"></div>

      <div>
        {fields.map((item, index) => (
          <div className="form-group" key={item}>
            <label htmlFor="{`external_activities.${index}.description_de`}">
              {t("EXTERNAL_ACT_INTEREST_DESC")}
            </label>

            <input
              style={{
                width: "100%",
                height: "130px",
                justifyContent: "flex-end",
              }}
              type="text"
              placeholder={t("EXTERNAL_ACT_INTEREST")}
              readOnly={isReadOnly}
              {...register(`${name}[${index}].description_de`)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddExternalActivities;
