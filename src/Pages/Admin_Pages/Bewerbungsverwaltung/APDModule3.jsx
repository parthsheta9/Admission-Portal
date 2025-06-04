import React from "react";
import { useFormContext } from "react-hook-form";

const APDModule3 = () => {
  const { register } = useFormContext();
  return (
    <>
      <select
        className="admin-input-userdata"
        id="degreeType"
        {...register("a")}
      >
        <option value="country">Previous selection: India</option>
        <option value="bachelor">Germany</option>
        <option value="other">Italy</option>
      </select>
      <input
        className="admin-input-userdata"
        type="text"
        name="degreeProgramName"
        placeholder="Place of Acquisition"
        {...register("b")}
      />
      <select
        className="admin-input-userdata"
        id="degreeType"
        {...register("c")}
      >
        <option value="country">Type of Certificate</option>
        <option value="bachelor">High school Diploma</option>
        <option value="other">Bootcamp</option>
      </select>
      <input
        className="admin-input-userdata"
        type="date"
        {...register("d")}
        placeholder="Datum"
      />
    </>
  );
};

export default APDModule3;
