import React, { createContext, useContext, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCountryData } from "../components/Apis/User_Apis/CommonDataApplicants_APIs";

const CountryDataContext = createContext();

export const useCountryData = () => useContext(CountryDataContext);

export const CountryDataProvider = ({ children }) => {
  const [mappedCountryOptions, setMappedCountryOptions] = useState([]);
  const [countryList, setCountryList] = useState([]);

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
        country_name: country.name_en || country.name_de || "Unknown",
      }));

      setCountryList(countryListData);
      setMappedCountryOptions(mapped);
    }
  }, [countryDataResponse, countryList]);

  return (
    <CountryDataContext.Provider
      value={{ countryList, mappedCountryOptions, isLoading, isError }}
    >
      {children}
    </CountryDataContext.Provider>
  );
};
