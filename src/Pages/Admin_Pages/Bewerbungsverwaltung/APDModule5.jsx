import React from "react";
import { useFormContext } from "react-hook-form";

const APDModule5 = ({ index }) => {
  const { register } = useFormContext();
  const base = `study_degrees.${index}`;

  return (
    <>
      <input
        className="admin-input-userdata"
        type="number"
        placeholder="Credits"
        {...register(`${base}.credits_admin`)}
        style={{ marginBottom: "20px" }}
      />
      <select
        className="admin-input-userdata"
        style={{ marginBottom: "10px" }}
        {...register(`${base}.finished_degree_admin`)}
      >
        <option value=""> Bachelor (sonstiger Abschluss) fertig?</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>
      <select
        className="admin-input-userdata"
        {...register(`${base}.finished_thesis_admin`)}
        style={{ marginBottom: "10px" }}
      >
        <option value="">Abschlussarbeit bereits bestanden?</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      {/*<select
        className="admin-input-userdata"
        {...register(`${base}.credits_other_university_admin`)}
        style={{ marginTop: "10px" }}
      >
        <option value="">Credits at other uni?</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>*/}

      <input
        style={{ marginBottom: "10px" }}
        className="admin-input-userdata"
        type="number"
        placeholder="Maximum credits"
        {...register(`${base}.maximum_credits_admin`)}
      />
    </>
  );
};

export default APDModule5;
