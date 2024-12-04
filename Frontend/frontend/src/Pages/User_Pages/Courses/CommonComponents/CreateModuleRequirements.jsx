// CreateModuleRequirements.js

import React from "react";
import { useFormContext } from "react-hook-form";
import PropTypes from "prop-types";

const CreateModuleRequirements = ({ data, errors, prefix = "default" }) => {
  const { register } = useFormContext();

  return (
    <div style={{ marginTop: "10px" }}>
      {/* Display dynamic requirement number */}
      <b style={{ marginTop: "30px" }}>
        {data.id}. {data.description_de}
      </b>
      <div style={{ marginTop: "40px" }} className="form-group">
        <label>
          {data.name_de} to the extent of a total of at least {data.credits}{" "}
          credits
        </label>
        <select
          name={`${prefix}_successfulModules`}
          {...register(`${prefix}_successfulModules`)}
          style={{
            backgroundColor: errors?.[`${prefix}_successfulModules`]
              ? "#F8E4E4"
              : "white",
            borderColor: errors?.[`${prefix}_successfulModules`]
              ? "#a94442"
              : "#696969",
          }}
        >
          <option value="">Select</option>
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select>
        {errors?.[`${prefix}_successfulModules`] && (
          <p style={{ color: "#a94442" }}>
            {errors[`${prefix}_successfulModules`].message}
          </p>
        )}
      </div>

      {data.part_name_de && (
        <div className="form-group" style={{ marginTop: "20px" }}>
          <label>
            {data.part_name_de}: at least {data.part_credits} credits
          </label>
          <select
            name={`${prefix}_partCredits`}
            {...register(`${prefix}_partCredits`)}
            style={{
              backgroundColor: errors?.[`${prefix}_partCredits`]
                ? "#F8E4E4"
                : "white",
              borderColor: errors?.[`${prefix}_partCredits`]
                ? "#a94442"
                : "#696969",
            }}
          >
            <option value="">Select</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
          {errors?.[`${prefix}_partCredits`] && (
            <p style={{ color: "#a94442" }}>
              {errors[`${prefix}_partCredits`].message}
            </p>
          )}
        </div>
      )}

      {data.sub_part_name_de && (
        <div className="form-group" style={{ marginTop: "20px" }}>
          <label>
            {data.sub_part_name_de}: at least {data.sub_part_credits} credits
          </label>
          <select
            name={`${prefix}_subPartCredits`}
            {...register(`${prefix}_subPartCredits`)}
            style={{
              backgroundColor: errors?.[`${prefix}_subPartCredits`]
                ? "#F8E4E4"
                : "white",
              borderColor: errors?.[`${prefix}_subPartCredits`]
                ? "#a94442"
                : "#696969",
            }}
          >
            <option value="">Select</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
          {errors?.[`${prefix}_subPartCredits`] && (
            <p style={{ color: "#a94442" }}>
              {errors[`${prefix}_subPartCredits`].message}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default CreateModuleRequirements;
