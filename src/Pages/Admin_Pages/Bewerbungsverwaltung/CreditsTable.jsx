import React, { useEffect, useState } from "react";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import Header from "../AdminCommonComponents/Header";
import { getSatisfiedRequirements } from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import ApplicantInfoBar from "./ApplicantInfoBar";
import { useQuery } from "@tanstack/react-query";

const CreditsTable = () => {
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;

  const navigate = useNavigate();
  const handleBack = () => {
    navigate("/faculty/Bewerbungsverwaltung");
  };

  const application_id = localStorage.getItem("application_id");

  console.log(application_id);

  const { data: satisfiedReqData } = useQuery({
    queryKey: ["satisfiedReqData", application_id],
    queryFn: () => getSatisfiedRequirements(application_id),
    enabled: !!application_id,
  });

  console.log(satisfiedReqData);

  const creditData = (satisfiedReqData?.data || []).map((item) => ({
    anforderung: item.requirement_name,
    akzeptierteCredit: item.module_credits,
    notwendigCredit: item.requirement_credits,
    auflagenCredits: item.obligation_credits,
    remainingCredit: item.remaining_credits,
    erfüllt: Boolean(item.credits_satisfied),
    requirement_id: item.requirement_id,
  }));

  const [columns, setColumns] = useState({
    anforderung: true,
    akzeptierteCredit: true,
    notwendigCredit: true,
    auflagenCredits: true,
    remainingCredit: true,
    erfüllt: true,
  });

  const totalPages = Math.ceil(creditData.length / rowsPerPage);
  const paginatedRows = creditData.slice(
    page * rowsPerPage,
    (page + 1) * rowsPerPage,
  );

  const rowsWithFeatures = paginatedRows.map((row) => ({
    ...row,
    erfüllt: row.erfüllt ? (
      <i
        className="fas fa-check-circle"
        style={{ color: "green", fontSize: "1.2rem" }}
        title="Fulfilled"
      ></i>
    ) : (
      <i
        className="fas fa-times-circle"
        style={{ color: "red", fontSize: "1.2rem" }}
        title="Not Fulfilled"
      ></i>
    ),
    anforderung: (
      <Link
        to={{
          pathname: `/faculty/module-certificate/${row.anforderung}`,
        }}
        onClick={() =>
          localStorage.setItem("requirement_id", row.requirement_id)
        }
        style={{
          cursor: "pointer",
          color: "black",
          fontWeight: "bold",
          textDecoration: "none",
        }}
        title="View Module Certificate"
      >
        {row.anforderung}
      </Link>
    ),
  }));

  const handleCheckboxChange = (column) => {
    setColumns((prev) => ({ ...prev, [column]: !prev[column] }));
  };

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

      <ApplicantInfoBar />
      <div
        style={{
          marginTop: "50px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h2
          style={{
            color: "#31708f",
            textAlign: "center",
          }}
        >
          Anforderungsübersicht für die fachliche Eignung
        </h2>

        <DynamicTable
          columns={Object.entries(columns)
            .filter(([, isVisible]) => isVisible)
            .map(([field]) => ({
              label: field
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, (str) => str.toUpperCase()),
              field,
            }))}
          rows={rowsWithFeatures}
          page={page}
          totalPages={totalPages}
          sortable={true}
          tableWidth="1700px"
          handleFirstPage={() => setPage(0)}
          handleLastPage={() => setPage(totalPages - 1)}
          handlePreviousPage={() => setPage((prev) => Math.max(prev - 1, 0))}
          handleNextPage={() =>
            setPage((prev) => Math.min(prev + 1, totalPages - 1))
          }
          handlePageClick={(pageNumber) => setPage(pageNumber)}
        />
      </div>
      <div style={{ height: "300px" }}></div>
    </div>
  );
};

export default CreditsTable;
