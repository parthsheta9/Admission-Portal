import React, { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getfurtherInformationData } from "../../../components/Apis/User_Apis/Course_Apis";

const Page2 = () => {
  const application_id = "f7bf4dce-a39f-4284-a8e4-b36daa455085";
  const {
    data: furtherInformationDataResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["furtherInformationData", application_id],
    queryFn: () => getfurtherInformationData(application_id),
    enabled: Boolean(application_id),
  });

  useEffect(() => {
    if (furtherInformationDataResponse?.data) {
      console.log(
        furtherInformationDataResponse?.data,
        "furtherInformationDataResponse"
      );
    }
  }, [furtherInformationDataResponse?.data]);
  return <div>Page2</div>;
};

export default Page2;
