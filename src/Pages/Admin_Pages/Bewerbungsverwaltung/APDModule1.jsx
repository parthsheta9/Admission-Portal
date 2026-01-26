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
        {...register("lastname_admin")}
        className="admin-input-userdata adminInputUserdata"
      />
      <input
        type="text"
        placeholder="Firstname"
        {...register("firstname_admin")}
        className="admin-input-userdata adminInputUserdata"
      />
      <select
        name="gender"
        {...register("gender_admin")}
        className="admin-input-userdata adminInputUserdata"
      >
        <option value="M">Männlich</option>
        <option value="W">Weiblich</option>
        <option value="other">Diverse</option>
        <option value="keine Angabe">Keine Angabe</option>
      </select>

      <input
        className="admin-input-userdata adminInputUserdata"
        type="date"
        {...register("birthdate_admin")}
      />
      <select
        className="admin-input-userdata adminInputUserdata"
        type="text"
        {...register("country_of_birth_admin")}
      >
        {mappedCountryOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {option.country_name}
          </option>
        ))}
      </select>
      <input
        className="admin-input-userdata adminInputUserdata "
        type="text"
        placeholder="Place of Birth"
        {...register("place_of_birth_admin")}
      />

      <select
        className="admin-input-userdata adminInputUserdata"
        name="nationality"
        {...register("nationality_admin")}
      >
        {mappedCountryOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {option.country_name}
          </option>
        ))}
      </select>
      <input
        className="admin-input-userdata adminInputUserdata"
        type="text"
        placeholder="Street and Number"
        {...register("address_admin")}
      />
      <input
        className="admin-input-userdata adminInputUserdata"
        type="text"
        placeholder="Addition to Address (c/o, apartment number, etc)"
        {...register("additional_address_admin")}
      />

      <select
        className="admin-input-userdata adminInputUserdata"
        name="country"
        placeholder="Country"
        {...register("country_admin")}
      >
        {mappedCountryOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {option.country_name}
          </option>
        ))}
      </select>
      <input
        className="admin-input-userdata adminInputUserdata"
        type="text"
        {...register("postal_code_admin")}
      />
      <input
        className="admin-input-userdata adminInputUserdata"
        type="text"
        placeholder="City"
        {...register("city_admin")}
      />
      <input
        className="admin-input-userdata adminInputUserdata"
        placeholder="Telephone / Phone number"
        type="number"
        {...register("phone_number_admin")}
      />
    </>
  );
};

export default APDModule1;
