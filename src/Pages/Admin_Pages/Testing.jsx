import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchUniversities = async () => {
  const response = await axios.get(
    "https://masterbewerberportal.wiwi.uni-goettingen.de/api/get_universities"
  );
  return response.data;
};

const Testing = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["universities"],
    queryFn: fetchUniversities,
  });

  useEffect(() => {
    if (data) {
      console.log("Fetched Data:", data);
    }
  }, [data]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error instanceof Error) {
    return <div>Error fetching data: {error.message}</div>;
  }

  return <div>Data fetched successfully. Check the console for details.</div>;
};

export default Testing;
