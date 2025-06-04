import React from "react";
import { useFormContext } from "react-hook-form";

const APDModule2 = () => {
  const { register } = useFormContext();
  return (
    <>
      <select
        className="admin-input-userdata"
        id="degreeType"
        {...register("degreeType-admin")}
      >
        <option value="previousBachelor">Previous selection: Bachelor</option>
        <option value="bachelor">Bachelor</option>
        <option value="other">Other</option>
      </select>
      <input
        className="admin-input-userdata"
        type="text"
        name="degreeProgramName"
        placeholder="Name of the degree Programm"
        {...register("degreeProgramName-admin")}
      />
      <input
        className="admin-input-userdata"
        type="text"
        id="collegeName"
        {...register("collegeName-admin")}
        placeholder="Name of College or University"
      />
      <input
        className="admin-input-userdata"
        type="text"
        id="collegePlace"
        {...register("collegePlace-admin")}
        placeholder="Place of the College or University"
      />
      <select
        className="admin-input-userdata"
        id="collegeType"
        {...register("collegeType-admin")}
        placeholder="Select"
      >
        <option value="previousUniversity">
          Previous selection: Wissenschaftliche Hochschule (Universität /
          Technische Hochschule)
        </option>
        <option value="universityTechnical">
          University / Technical College
        </option>
        <option value="universityAppliedScience">
          University of Applied Science
        </option>
        <option value="other">Other</option>
      </select>
      <select
        className="admin-input-userdata"
        id="collegeCountry"
        {...register("collegeCountry-admin")}
      >
        <option value="" disabled>
          Please select the Country
        </option>
      </select>
    </>
  );
};

export default APDModule2;
