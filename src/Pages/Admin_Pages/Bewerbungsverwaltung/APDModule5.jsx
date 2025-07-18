import React from "react";
import { useFormContext } from "react-hook-form";

const APDModule5 = ({ index }) => {
  const { register } = useFormContext();
  const base = `study_degrees.${index}`;

  return (
    <>
      <select
        className="admin-input-userdata"
        {...register(`${base}.finished_thesis`)}
        style={{ marginBottom: "40px" }}
      >
        <option value="">Finished thesis?</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      <input
        className="admin-input-userdata"
        type="number"
        placeholder="Credits"
        {...register(`${base}.credits`)}
      />

      <select
        className="admin-input-userdata"
        {...register(`${base}.credits_other_university`)}
        style={{ marginTop: "10px" }}
      >
        <option value="">Credits at other uni?</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      <input
        className="admin-input-userdata"
        type="number"
        placeholder="Maximum credits"
        {...register(`${base}.maximum_credits`)}
        style={{ marginTop: "10px" }}
      />
    </>
  );
};

export default APDModule5;
