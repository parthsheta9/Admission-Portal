import React, { createContext, useContext, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCountryData } from "../Apis/User_Apis/CommonDataApplicants_APIs";
import { useTranslation } from "react-i18next";

const CountryDataContext = createContext();

export const useCountryData = () => useContext(CountryDataContext);

export const CountryDataProvider = ({ children }) => {
  const [mappedCountryOptions, setMappedCountryOptions] = useState([]);
  const [countryList, setCountryList] = useState([]);
  const { i18n } = useTranslation();

  const {
    data: countryDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["countryData"],
    queryFn: getCountryData,
  });

  useEffect(() => {
    if (countryDataResponse?.data) {
      const countryListData = countryDataResponse.data;

      const mapped = countryListData.map((country) => ({
        id: country.id,
        country_name:
          i18n.language === "de"
            ? country.name_de || country.name_en
            : country.name_en,
      }));
      console.log("countryDataResponse", countryDataResponse);
      setCountryList(countryListData);

      setMappedCountryOptions(mapped);
    }
  }, [countryDataResponse, i18n.language]);

  const getCountryName = (countryId) => {
    const country = countryList.find((country) => country.id === countryId);
    return country ? country.name_de : "";
  };

  return (
    <CountryDataContext.Provider
      value={{
        countryList,
        mappedCountryOptions,
        isLoading,
        isError,
        getCountryName,
      }}
    >
      {children}
    </CountryDataContext.Provider>
  );
};
