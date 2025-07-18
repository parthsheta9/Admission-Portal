import React from "react";
import { useFormContext } from "react-hook-form";
import { useCountryData } from "../../../contexts/CountryData";
import LoadingAnimation from "../../User_Pages/LoadingAnimation/LoadingAnimation";

const APDModule1 = () => {
  const { register } = useFormContext();
  const { mappedCountryOptions, countryList, isLoading, isError } =
    useCountryData();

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
        {...register("gender")}
        className="admin-input-userdata"
      >
        <option value="M">Männlich</option>
        <option value="W">Weiblich</option>
        <option value="other">Diverse</option>
        <option value="keine Angabe">Keine Angabe</option>
      </select>

      <input
        className="admin-input-userdata"
        type="date"
        {...register("birthdate-admin")}
      />
      <select
        className="admin-input-userdata"
        type="text"
        {...register("country-of-birth-admin")}
      >
        {mappedCountryOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {option.country_name}
          </option>
        ))}
      </select>
      <input
        className="admin-input-userdata"
        type="text"
        placeholder="Place of Birth"
        {...register("place-of-birth-admin")}
      />

      <select
        className="admin-input-userdata"
        name="nationality"
        {...register("nationality-admin")}
      >
        {mappedCountryOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {option.country_name}
          </option>
        ))}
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
        {...register("country")}
      >
        {mappedCountryOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {option.country_name}
          </option>
        ))}
      </select>
      <input
        className="admin-input-userdata"
        type="text"
        {...register("postal-code-admin")}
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
