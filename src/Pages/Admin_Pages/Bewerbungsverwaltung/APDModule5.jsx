import React from "react";
import { useFormContext } from "react-hook-form";

const APDModule5 = () => {
  const { register } = useFormContext();
  return (
    <>
      <select
        className="admin-input-userdata"
        id="degreeType"
        {...register("aaa")}
        style={{ marginBottom: "40px" }}
      >
        <option value="country">Yes</option>
        <option value="bachelor">No</option>
      </select>
      <input
        className="admin-input-userdata"
        type="number"
        placeholder="Credits"
        {...register("bbb")}
      />
      <select
        className="admin-input-userdata"
        id="degreeType"
        {...register("ccc")}
      >
        <option value="country">Yes</option>
        <option value="bachelor">No</option>
      </select>
      <input
        className="admin-input-userdata"
        placeholder="Credits"
        type="number"
        {...register("ddd")}
        style={{ marginTop: "10px" }}
      />
    </>
  );
};

export default APDModule5;
