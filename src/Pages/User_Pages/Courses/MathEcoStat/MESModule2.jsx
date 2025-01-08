import React from "react";
import { useFormContext } from "react-hook-form";

const MESModule2 = ({ errors }) => {
  const { register } = useFormContext();

  return (
    <form style={{ marginTop: "40px" }}>
      <b>2. Query about completed modules in BWL und VWL (Requirements)</b>
      <div style={{ marginTop: "40px" }} className="form-group">
        <label>
          Successful passed modules in BWL und VWL to the extent of a total of
          at least 60 credits
        </label>
        <select
          name="successfulModules60Credits"
          {...register("successfulModules60Credits")}
          style={{
            backgroundColor: errors.successfulModules60Credits
              ? "#F8E4E4"
              : "white",
            borderColor: errors?.successfulModules60Credits
              ? "#a94442"
              : "	#696969",
          }}
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>
      <div style={{ marginTop: "30px" }} className="form-group">
        <label>Under this at least 30 credits in FRS</label>
        <select
          name="successfulModules30Credits"
          {...register("successfulModules30Credits")}
          style={{
            backgroundColor: errors.successfulModules30Credits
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
      <div style={{ marginTop: "30px" }} className="form-group">
        <label>
          Under this at least 18 credits in mittleres und hohes Niveau
        </label>
        <select
          name="successfulModules18Credits"
          {...register("successfulModules18Credits")}
          style={{
            backgroundColor: errors.successfulModules18Credits
              ? "#F8E4E4"
              : "white",
            borderColor: errors?.successfulModules18Credits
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

export default MESModule2;
