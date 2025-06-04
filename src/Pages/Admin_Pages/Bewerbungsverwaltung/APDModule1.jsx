import React from "react";
import { useFormContext } from "react-hook-form";

const APDModule1 = () => {
  const { register } = useFormContext();
  return (
    <>
      <input
        type="text"
        placeholder="Lastname"
        {...register("lastname-admin")}
        className="admin-input-userdata"
      />
      <input
        type="text"
        placeholder="Firstname"
        {...register("firstname-admin")}
        className="admin-input-userdata"
      />
      <select
        name="gender"
        {...register("gender", {})}
        className="admin-input-userdata"
      >
        <option value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Diverse</option>
        <option value="other">Not Specified</option>
      </select>

      <input
        className="admin-input-userdata"
        type="date"
        {...register("birthdate-admin")}
      />
      <input
        className="admin-input-userdata"
        type="text"
        {...register("country-of-birth-admin")}
      />
      <input
        className="admin-input-userdata"
        type="text"
        placeholder="Place of Birth"
        {...register("place-of-birth-admin")}
      />

      <select
        className="admin-input-userdata"
        name="nationality"
        {...register("nationality-admin", {})}
      >
        <option value="">Previous Selection : German</option>
        <option value="male">Indian</option>
        <option value="female">German</option>
        <option value="other">French</option>
        <option value="other">British</option>
      </select>
      <input
        className="admin-input-userdata"
        type="text"
        placeholder="Street and Number"
        {...register("address-admin")}
      />
      <input
        className="admin-input-userdata"
        type="text"
        placeholder="Addition to Address (c/o, apartment number, etc)"
        {...register("additional-address-admin")}
      />

      <select
        className="admin-input-userdata"
        name="country"
        placeholder="Country"
        {...register("country", {})}
      >
        <option value="">Previous Selection : Germay</option>
        <option value="male">India</option>
        <option value="female">Germay</option>
        <option value="other">France</option>
        <option value="other">Britain</option>
      </select>
      <input
        className="admin-input-userdata"
        type="text"
        {...register("birthdate-admin")}
      />
      <input
        className="admin-input-userdata"
        type="text"
        placeholder="City"
        {...register("city-admin")}
      />
      <input
        className="admin-input-userdata"
        placeholder="Telephone / Phone number"
        type="number"
        {...register("phone-number-admin")}
      />
    </>
  );
};

export default APDModule1;
