import React from "react";
import { useFormContext } from "react-hook-form";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";
import { useTranslation } from "react-i18next";

const FTAModule2 = ({ errors }) => {
  const { register } = useFormContext();
  const { t } = useTranslation();

  return (
    <form style={{ marginTop: "40px" }}>
      <b>2.{t("FTA_SEC_2")}</b>
      <p style={{ marginTop: "30px" }}>{t("FTA_SEC_2_DES")}</p>
      <div style={{ marginTop: "40px" }} className="form-group">
        <label>
          Successful passed modules in Betriebswirtschaftslehre und
          Volkswirtschaftslehre to the extent of a total of at least 60 credits
        </label>
        <select
          name="creditRequire60"
          {...register("creditRequire60")}
          style={{
            backgroundColor: errors?.creditRequire60 ? "#F8E4E4" : "white",
            borderColor: errors?.creditRequire60 ? "#a94442" : "	#696969",
          }}
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>
      <div style={{ marginTop: "30px" }} className="form-group">
        <label>
          Under this at least 30 credits in Finanzwirtschaft, Controlling,
          externe Rechnungslegung/Wirtschaftsprüfung, Unternehmensbesteuerung,
          Mikroökonomik und Finanzwissenschaft
        </label>
        <select
          name="creditRequire30"
          {...register("creditRequire30")}
          style={{
            backgroundColor: errors.creditRequire30 ? "#F8E4E4" : "white",
            borderColor: errors?.creditRequire30 ? "#a94442" : "	#696969",
          }}
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>
      <div style={{ marginTop: "30px" }} className="form-group">
        <label>
          Under this at least 18 credits in Kapitalmarkttheorie,
          Finanzmanagement, wert- und finanzorientiertes Controlling,
          kapitalmarktorientierte Rechnungslegung und Betriebwirtschaftliche
          Steuerlehre
        </label>
        <select
          name="creditRequire18"
          {...register("creditRequire18")}
          style={{
            backgroundColor: errors.creditRequire18 ? "#F8E4E4" : "white",
            borderColor: errors?.creditRequire18 ? "#a94442" : "	#696969",
          }}
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>
    </form>
  );
};

export default FTAModule2;
