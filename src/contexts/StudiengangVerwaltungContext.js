import React, { createContext, useContext, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCourses } from "../Apis/Admin_APIs/StudiengangsVerwaltug_APIs";

const StudiengangVerwaltungContext = createContext();

export const useStudiengangVerwaltungData = () =>
  useContext(StudiengangVerwaltungContext);

export const StudiengangVerwaltungDataProvider = ({ children }) => {
  const [courseData, setCourseData] = useState();
  const {
    data: responseData = {},
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  useEffect(() => {
    if (responseData) {
      console.log(responseData);
      setCourseData(responseData);
    }
  }, [responseData]);
  return (
    <StudiengangVerwaltungContext.Provider
      value={{ courseData, isError, isLoading }}
    >
      {children}
    </StudiengangVerwaltungContext.Provider>
  );
};
