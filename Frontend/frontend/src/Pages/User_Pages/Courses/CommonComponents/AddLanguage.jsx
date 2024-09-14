import React, { useState } from "react";
import "./Module.css";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";
import { useTranslation } from "react-i18next";

const AddLanguage = ({}) => {
  const [data, setData] = useState([
    {
      Language: "",
      Language_level: "",
      Proof_Certificate: "",
    },
  ]);

  const { t } = useTranslation();

  const handleClick = () => {
    setData([
      ...data,
      { Language: "", Language_level: "", Proof_Certificate: "" },
    ]);
  };

  const handleDelete = (index) => {
    if (index >= 1) {
      const updatedData = data.filter((_, i) => i !== index);
      setData(updatedData);
    }
  };

  return (
    <div style={{ marginTop: "70px" }}>
      <p style={{ fontSize: "22px" }}>Additional language skills</p>
      <div className="line"></div>
      <div style={{ marginTop: "40px" }}>
        <div className="CRFModule2-container">
          <div>{t("LANGUAGE")}</div>
          <div>{t("LANGUAGE_LEVEL")} </div>
          <div>{t("PROOF_CERTIFICATE")}</div>
        </div>
        {data.map((item, index) => (
          <div className="dynamic-input" key={index}>
            <input
              className="dynamic-input-element"
              name="Language"
              placeholder={t("LANGUAGE_NAME")}
              value={item.Language}
            />

            <select
              className="dynamic-input-element"
              name="Language_level"
              value={item.Language_level}
            >
              <option value="">{t("PLEASE_SELECT")}</option>
              <option value="I">I (Introduction)</option>
              <option value="II">II (Intermediate)</option>
              <option value="III">III (Advanced)</option>
              <option value="IV">Mother Language</option>
            </select>

            <input
              className="dynamic-input-element"
              name="Proof_Certificate"
              placeholder={t("NAME_CERTIFICATE")}
              value={item.Proof_Certificate}
            />
            {index === 0 ? (
              <button className="dynamic-input-element" disabled>
                -
              </button>
            ) : (
              <button
                className="dynamic-input-element delete-btn"
                onClick={() => handleDelete(index)}
              >
                {t("DELETE_LANGUAGE")}
              </button>
            )}
          </div>
        ))}
        <div
          className="dynamic-input-btn-container"
          style={{ marginTop: "40px" }}
        >
          <button className="dynamic-input-btn" onClick={handleClick}>
            {t("ADD_LANGUAGE")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddLanguage;
