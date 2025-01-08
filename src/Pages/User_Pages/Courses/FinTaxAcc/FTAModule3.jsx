import React from "react";
import { useFormContext } from "react-hook-form";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";
import { useTranslation } from "react-i18next";

const FTAModule3 = ({ errors }) => {
  const { register } = useFormContext();
  const { t } = useTranslation();
  return (
    <form style={{ marginTop: "40px" }}>
      <b>3.{t("FTA_SEC_3")}</b>

      <div className="form-group" style={{ marginTop: "60px" }}>
        <label>
          Successful passed modules in EInhornforschung to the extent of a total
          of at least 10 credits
        </label>
        <select
          name="successfulModules10Credits"
          {...register("successfulModules10Credits")}
          style={{
            backgroundColor: errors?.successfulModules10Credits
              ? "#F8E4E4"
              : "white",
            borderColor: errors?.successfulModules10Credits
              ? "#a94442"
              : "	#696969",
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

export default FTAModule3;
