import React, { createContext, useContext, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getIngData } from "../components/Apis/User_Apis/CommonDataApplicants_APIs";
import { getDepData } from "../components/Apis/User_Apis/CommonDataApplicants_APIs";
import { getTrainingData } from "../components/Apis/User_Apis/CommonDataApplicants_APIs";


const IndDepTrainingDataContext = createContext();

export const useIndDepTrainingData = () =>
  useContext(IndDepTrainingDataContext);

export const IndDepTrainingDataProvider = ({ children }) => {
  const [mappedIndOptions, setMappedIndOptions] = useState([]);
  const [mappedDepOptions, setMappedDepOptions] = useState([]);
  const [mappedTrainingOptions, setMappedTrainingOptions] = useState([]);
  const [indList, setIndList] = useState([]);
  const [depList, setDepList] = useState([]);
  const [trainingList, setTrainingList] = useState([]);

  const {
    data: indDataResponse,
    isLoading: indDataLoading,
    isError: indDataError,
  } = useQuery({
    queryKey: ["indData"],
    queryFn: getIngData,
  });
  const {
    data: depDataResponse,
    isLoading: depDataLoading,
    isError: depDataError,
  } = useQuery({
    queryKey: ["depData"],
    queryFn: getDepData,
  });
  const {
    data: trainingDataResponse,
    isLoading: trainingDataLoading,
    isError: trainingDataError,
  } = useQuery({
    queryKey: ["trainingData"],
    queryFn: getTrainingData,
  });

  useEffect(() => {
    if (indDataResponse?.data) {
      const indListData = indDataResponse.data;

      const mapped = indListData.map((ind) => ({
        id: ind.id,
        ind_name: ind.name_en || ind.name_de || "",
      }));

      setIndList(indListData);
      setMappedIndOptions(mapped);
    }
  }, [indDataResponse, indList]);

  useEffect(() => {
    if (depDataResponse?.data) {
      const depListData = depDataResponse.data;

      const mapped = depListData.map((dep) => ({
        id: dep.id,
        dep_name: dep.name_en || dep.name_de || "",
      }));

      setDepList(depListData);
      setMappedDepOptions(mapped);
    }
  }, [depDataResponse, depList]);
  useEffect(() => {
    if (trainingDataResponse?.data) {
      const trainingListData = trainingDataResponse.data;

      const mapped = trainingListData.map((training) => ({
        id: training.id,
        training_name: training.name_en || training.name_de || "",
      }));

      setTrainingList(trainingListData);
      setMappedTrainingOptions(mapped);
    }
  }, [trainingDataResponse, trainingList]);

  const mapFieldValues = (
    fields,
    list,
    fieldKey,
    targetKey,
    setValue,
    name
  ) => {
    fields.forEach((field, index) => {
      if (field[fieldKey] && list?.length) {
        const selectedItem = list.find((item) => item.id === field[fieldKey]);
        if (selectedItem) {
          setValue(`${name}[${index}].${targetKey}`, selectedItem.id);
          console.log(`Mapped ${fieldKey} -> ${targetKey}:`, selectedItem);
        }
      }
    });
  };

  return (
    <IndDepTrainingDataContext.Provider
      value={{
        indList,
        depList,
        trainingList,
        mappedIndOptions,
        mappedDepOptions,
        mappedTrainingOptions,
        indDataLoading,
        depDataLoading,
        trainingDataLoading,
        indDataError,
        depDataError,
        trainingDataError,
        mapFieldValues,
      }}
    >
      {children}
    </IndDepTrainingDataContext.Provider>
  );
};
