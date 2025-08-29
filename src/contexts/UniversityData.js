import React, { createContext, useContext, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getUniversityData } from "../Apis/User_Apis/CommonDataApplicants_APIs";

const UniversityDataContext = createContext();

export const useUniversityData = () => useContext(UniversityDataContext);

export const UniversityDataProvider = ({ children }) => {
  const [mappedUniOptions, setMappedUniOptions] = useState([]);
  const [universityList, setUniversityList] = useState([]);

  const {
    data: universityDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["universityData"],
    queryFn: getUniversityData,
  });

  useEffect(() => {
    if (universityDataResponse) {
      const universityListData = universityDataResponse?.data;

      const mapped = universityListData?.map((university) => ({
        id: university.id,
        uni_name: university.name || "",
        country_id: university.country_id,
        name_list: university.name_list,
      }));

      setUniversityList(universityListData);
      console.log(universityDataResponse, "universityDataResponse");
      setMappedUniOptions(mapped);
    }
  }, [universityDataResponse]);

  const getUniversityName = (universityId) => {
    const university = universityList.find((uni) => uni.id === universityId);
    return university ? university.name : "";
  };

  return (
    <UniversityDataContext.Provider
      value={{
        universityList,
        mappedUniOptions,
        isLoading,
        isError,
        getUniversityName,
      }}
    >
      {children}
    </UniversityDataContext.Provider>
  );
};
