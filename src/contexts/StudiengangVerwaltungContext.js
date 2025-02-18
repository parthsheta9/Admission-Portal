import React, { createContext, useContext, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getSemesters } from "../Apis/Admin_APIs/StudiengangsVerwaltug_APIs";

const StudiengangVerwaltungContext = createContext();

export const useStudiengangVerwaltungData = () =>
  useContext(StudiengangVerwaltungContext);

export const StudiengangVerwaltungDataProvider = ({ children }) => {
  const [semestersData, setSemestersData] = useState([]);

  const {
    data: semesterData,
    isLoading: semesterLoading,
    isError: semesterError,
  } = useQuery({
    queryKey: ["currentSemesterData"],
    queryFn: () => getSemesters(),
  });

  useEffect(() => {
    if (semesterData) {
      console.log(semesterData);
    }
    setSemestersData(semesterData);
  }, [semesterData]);
  return (
    <StudiengangVerwaltungContext.Provider
      value={{ semestersData, semesterLoading, semesterError }}
    >
      {children}
    </StudiengangVerwaltungContext.Provider>
  );
};
