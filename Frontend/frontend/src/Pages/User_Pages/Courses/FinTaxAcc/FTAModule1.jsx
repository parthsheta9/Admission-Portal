import React from "react";
import { useFormContext } from "react-hook-form";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";

const FTAModule1 = ({ errors }) => {
  const { register } = useFormContext();

  return (
    <form>
      <b>
        1. Query about completed modules in Mathematik, Statistik oder
        Ökonometrie (Requirements)
      </b>
      <div className="form-group" style={{ marginTop: "60px" }}>
        <label>
          Successful passed modules in Mathematik, Statistik oder Ökonometrie to
          the extent of a total of at least 12 credits
        </label>
        <select
          name="successfulModules30Credits"
          {...register("successfulModules30Credits")}
          style={{
            backgroundColor: errors?.successfulModules30Credits
              ? "#F8E4E4"
              : "white",
            borderColor: errors?.successfulModules30Credits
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

export default FTAModule1;
