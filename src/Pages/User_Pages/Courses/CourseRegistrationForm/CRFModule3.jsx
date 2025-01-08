import React from "react";
import { useFormContext } from "react-hook-form";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";

const CRFModule3 = ({ errors }) => {
  const { register } = useFormContext();

  return (
    <form style={{ marginTop: "70px" }}>
      <b>
        2. Query about completed modules in Mathe, Statistik. Ökonometrie
        (Requirements)
      </b>

      <div className="form-group" style={{ marginTop: "40px" }}>
        <label style={{ fontWeight: "normal" }}>
          Successful passed modules in Mathe, Statistik. Ökonometrie to the
          extent of a total of at least 20 credits
        </label>
        <select
          name="successfulModules20Credits"
          {...register("successfulModules20Credits")}
          style={{
            backgroundColor: errors.successfulModules20Credits
              ? "#F8E4E4"
              : "white",
            borderColor: errors?.successfulModules20Credits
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

export default CRFModule3;
