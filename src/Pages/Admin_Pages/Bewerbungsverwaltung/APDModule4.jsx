import React from "react";
import { useFormContext } from "react-hook-form";

const APDModule4 = () => {
  const { register } = useFormContext();
  return (
    <>
      <select
        className="admin-input-userdata"
        id="degreeType"
        {...register("aa")}
      >
        <option value="country">Yes</option>
        <option value="bachelor">No</option>
      </select>
      <input
        className="admin-input-userdata"
        type="text"
        style={{ height: "80px" }}
        placeholder="Which Course & Which Uni"
        {...register("bb")}
      />
      <select
        className="admin-input-userdata"
        id="degreeType"
        {...register("cc")}
      >
        <option value="country">Yes</option>
        <option value="bachelor">No</option>
      </select>
      <input
        style={{ height: "80px" }}
        className="admin-input-userdata"
        placeholder="Which Course & Which Uni"
        type="text"
        {...register("dd")}
      />
    </>
  );
};

export default APDModule4;
