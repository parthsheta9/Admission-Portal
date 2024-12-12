import React from "react";
import { useFormContext } from "react-hook-form";
import "../../ProfileBearbeiten/ProfileBearbeiten.css";
import { useExtraRequirementsFormFields } from "../../../../contexts/CourseExtraRequirementContext";

const CRFModule1 = ({ errors }) => {
  const { register } = useFormContext();
  const { additionalFields } = useExtraRequirementsFormFields();

  return (
    <form>
      <b>1. Query about completed modules in Test (Requirements)</b>
      <div style={{ marginTop: "40px" }} className="form-group">
        <label>
          Successful passed modules in Test to the extent of a total of at least
          30 credits
        </label>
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
      {additionalFields.map((field) => (
        <div
          key={field.name}
          style={{ marginTop: "20px" }}
          className="form-group"
        >
          <label>{field.label}</label>
          <select
            name={field.name}
            {...register(field.name)}
            style={{
              backgroundColor: errors[field.name] ? "#F8E4E4" : "white",
              borderColor: errors[field.name] ? "#a94442" : "#696969",
            }}
          >
            {field.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      ))}

      <div className="form-group" style={{ marginTop: "20px" }}>
        <label>At least 18 credits in Test 2: </label>
        <select
          name="creditsInTest2"
          {...register("creditsInTest2")}
          style={{
            backgroundColor: errors.creditsInTest2 ? "#F8E4E4" : "white",
            borderColor: errors?.creditsInTest2 ? "#a94442" : "	#696969",
          }}
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </div>

      <div className="form-group" style={{ marginTop: "20px" }}>
        <label>At least 6 credits in Test 3: </label>
        <select
          name="creditsInTest3"
          {...register("creditsInTest3")}
          style={{
            backgroundColor: errors.creditsInTest3 ? "#F8E4E4" : "white",
            borderColor: errors?.creditsInTest3 ? "#a94442" : "	#696969",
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

export default CRFModule1;
