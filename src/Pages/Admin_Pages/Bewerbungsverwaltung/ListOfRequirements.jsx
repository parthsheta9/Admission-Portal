import React, { useMemo } from "react";
import Header from "../AdminCommonComponents/Header";
import { useNavigate } from "react-router-dom";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import { getObligationsByApplication } from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import { useQuery } from "@tanstack/react-query";
import LoadingAnimation from "../../User_Pages/LoadingAnimation/LoadingAnimation";

const ListOfObligations = () => {
  const application_id = localStorage.getItem("application_id");

  const {
    data: obligationsData,
    isError: obligationsDataError,
    isLoading: obligationsDataLoading,
  } = useQuery({
    queryKey: ["obligationsData", application_id],
    queryFn: () => getObligationsByApplication(application_id),
    enabled: Boolean(application_id),
  });

  const obligations = useMemo(() => obligationsData?.data || [], [obligationsData]);

  const columns = useMemo(() => {
    return [
      { field: "module_name", label: "Name" },
      { field: "module_number", label: "Modulnummer" },
      { field: "credits", label: "Credits" },
      { field: "status", label: "Status" },
      { field: "deadline", label: "Deadline" },
      { field: "creator", label: "Ersteller" },
    ];
  }, []);

  const rows = useMemo(() => {
    return obligations.map((item) => ({
      module_name: item.module_name ?? item.Modulname ?? "",
      module_number: item.module_number ?? item.Modulnummer ?? "",
      credits: item.credits ?? item.Credits ?? "",
      status: item.status ?? "",
      deadline: item.deadline ?? "",
      creator: item.creator_name ?? item.creator ?? item.creator_id ?? "",
    }));
  }, [obligations]);

  const navigate = useNavigate();
  const handleBack = () => {
    navigate("/faculty/Bewerbungsverwaltung");
  };

  if (obligationsDataLoading) {
    return (
      <div>
        <LoadingAnimation />
      </div>
    );
  }

  if (obligationsDataError) {
    return <p style={{ color: "red" }}>Failed to load obligations</p>;
  }

  return (
    <div>
      <Header
        headerDescription=""
        buttons={[
          {
            text: "Zur Bewerbungsübersicht",
            onClick: handleBack,
            type: "button",
            bgColor: "#337AB7",
            style: { width: "290px" },
          },
        ]}
      ></Header>
      <h2
        style={{
          color: "#31708f",
          textAlign: "center",
        }}
      >
        Anforderungsliste
      </h2>
      <DynamicTable
        tableWidth="1500px"
        columns={columns}
        rows={rows}
        page={0}
        totalPages={1}
      />
      <div style={{ height: "250px" }}></div>
    </div>
  );
};

export default ListOfObligations;
