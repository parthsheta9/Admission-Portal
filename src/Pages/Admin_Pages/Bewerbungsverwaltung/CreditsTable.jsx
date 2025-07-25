import React, { useEffect, useState } from "react";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import Header from "../AdminCommonComponents/Header";
import { getSatisfiedRequirements } from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const CreditsTable = () => {
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const application_id = localStorage.getItem("application_id");
  console.log(application_id);

  const { data: satisfiedReqData } = useQuery({
    queryKey: ["satisfiedReqData", application_id],
    queryFn: () => getSatisfiedRequirements(application_id),
    enabled: !!application_id,
  });

  const creditData = (satisfiedReqData?.data || []).map((item) => ({
    subjectName: item.requirement_name,
    subjectCandidateCredit: item.module_credits,
    requiredCredit: item.level_module_credits,
    obligationsCredits: item.obligation_credits,
    remainingCredit: item.level_obligation_credits,
    fulfilledRequirement: Boolean(item.credits_satisfied),
    requirement_id: item.requirement_id,
  }));

  const [columns, setColumns] = useState({
    subjectName: true,
    subjectCandidateCredit: true,
    requiredCredit: true,
    obligationsCredits: true,
    remainingCredit: true,
    fulfilledRequirement: true,
  });

  const totalPages = Math.ceil(creditData.length / rowsPerPage);
  const paginatedRows = creditData.slice(
    page * rowsPerPage,
    (page + 1) * rowsPerPage
  );

  const rowsWithFeatures = paginatedRows.map((row) => ({
    ...row,
    fulfilledRequirement: row.fulfilledRequirement ? (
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
    subjectName: (
      <Link
        to={{
          pathname: `/faculty/module-certificate/${row.subjectName}`,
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
        {row.subjectName}
      </Link>
    ),
  }));

  const handleCheckboxChange = (column) => {
    setColumns((prev) => ({ ...prev, [column]: !prev[column] }));
  };

  return (
    <div>
      <div
        style={{
          marginTop: "50px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <p
          style={{
            textAlign: "center",
            color: "#31708f",
            fontWeight: "bold",
            marginBottom: "50px",
          }}
        >
          Modules by Lennard Wigbers pending examination So far,
        </p>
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
    </div>
  );
};

export default CreditsTable;
