import React, { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import { getRaking } from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import StatusBadge from "./StatusBadge";
import FinalDecisionBadge from "./FinalDecisionBadge";
import { Link, useNavigate } from "react-router-dom";

const RankingPage = () => {
  const [rankingRows, setRankingRows] = useState([]);
  const rowsPerPage = 10;
  const [page, setPage] = useState(0);
  const navigate = useNavigate();
  const selectedProgram = localStorage.getItem("admin.selectedProgram.wiwi");
  const selectedSemester = localStorage.getItem("admin.selectedSemester.wiwi");

  const {
    data: rankingData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["ranking", selectedProgram, selectedSemester],
    queryFn: () => getRaking(selectedProgram, selectedSemester),
    enabled: Boolean(selectedProgram && selectedSemester),
    keepPreviousData: true,
  });

  useEffect(() => {
    const ranking = rankingData?.data;
    if (!Array.isArray(ranking) || ranking.length === 0) {
      setRankingRows([]);
      return;
    }

    setRankingRows(
      ranking.map((r) => ({
        application_id: r.application_id,
        application_number: r.application_number,
        firstname: r.firstname,
        lastname: r.lastname,
        status: (
          <StatusBadge
            status={r.status}
            statusList={r.status_list}
            maxWidth={200}
            minWidth={130}
            size="lg"
          />
        ),
        missing_credits: r.missing_credits ?? "—",
        current_decision: (
          <FinalDecisionBadge
            decision={r.final_decision}
            applicationId={r.application_id}
            size="lg"
            showIcon={true}
          />
        ),
        nationality: r.nationality ?? "—",
        internal: r.internal ? (
          <b> {r.matriculation_number}</b>
        ) : (
          <div>
            <i className="fas fa-remove fa-lg" style={{ color: "red" }} />
          </div>
        ),
        last_edited: r.last_edited
          ? new Date(r.last_edited).toLocaleString("de-DE")
          : "—",
        actions: renderEditingButtons(r.application_id),
      }))
    );
  }, [rankingData]);

  const renderEditingButtons = (application_id) => (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <Link
        to="/faculty/Bewerbungsverwaltung/admin-personal-data"
        onClick={() => localStorage.setItem("application_id", application_id)}
      >
        <button
          className="course-manage-btn icon-btn"
          style={{ background: "#5Cb85C" }}
          title="Persönlichen Daten"
        >
          <i className="fas fa-user fa-lg" style={{ color: "#fff" }}></i>
        </button>
      </Link>
      <Link
        to="/faculty/Bewerbungsverwaltung/work-related-data"
        onClick={() => localStorage.setItem("application_id", application_id)}
      >
        <button
          className="course-manage-btn icon-btn"
          style={{ background: "#5Cb85C" }}
          title="Arbeitbezogene Daten"
        >
          <i className="fas fa-briefcase fa-lg" style={{ color: "#fff" }}></i>
        </button>
      </Link>
      <Link
        to="/faculty/Bewerbungsverwaltung/module"
        onClick={() => localStorage.setItem("application_id", application_id)}
      >
        <button
          className="course-manage-btn icon-btn"
          style={{ background: "#337AB7" }}
          title="Modulenachweise"
        >
          <i className="fas fa-list fa-lg" style={{ color: "#fff" }}></i>
        </button>
      </Link>
      <Link
        to="/faculty/Bewerbungsverwaltung/uploaded-data"
        onClick={() => localStorage.setItem("application_id", application_id)}
      >
        <button
          className="course-manage-btn icon-btn"
          style={{ background: "#337AB7" }}
          title="Hochgeladene Dokumente"
        >
          <i className="fas fa-folder-open fa-lg" style={{ color: "#fff" }}></i>
        </button>
      </Link>
      <Link
        to="/faculty/Bewerbungsverwaltung/langauge-proficiency-data"
        onClick={() => localStorage.setItem("application_id", application_id)}
      >
        <button
          className="course-manage-btn icon-btn"
          style={{ background: "#337AB7" }}
          title="Sprachnachweise"
        >
          <i className="fas fa-globe fa-lg" style={{ color: "#fff" }}></i>
        </button>
      </Link>
      <Link
        to="/faculty/Bewerbungsverwaltung/list-of-requirements"
        onClick={() => localStorage.setItem("application_id", application_id)}
      >
        <button
          className="course-manage-btn icon-btn"
          style={{ background: "#5bc0de" }}
          title="Liste von Auflagen (Module)"
        >
          <i className="fas fa-font fa-lg" style={{ color: "#fff" }}></i>
        </button>
      </Link>
    </div>
  );

  const filteredRows = useMemo(() => rankingRows, [rankingRows]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / rowsPerPage));
  const paginatedRows = useMemo(
    () => filteredRows.slice(page * rowsPerPage, (page + 1) * rowsPerPage),
    [filteredRows, page]
  );

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <button
          onClick={() => navigate("/faculty/Bewerbungsverwaltung")}
          className="continue-btn"
          style={{
            margin: "20px",
            padding: "10px 20px",
            backgroundColor: "#337AB7",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            fontSize: "22px",
            maxWidth: "130px",
            marginTop: "100px",
          }}
        >
          Züruck
        </button>
      </div>
      <DynamicTable
        columns={[
          { field: "application_number", label: "Bewerbungsnummer" },
          { field: "firstname", label: "Vorname" },
          { field: "lastname", label: "Nachname" },
          { field: "status", label: "Status" },
          { field: "missing_credits", label: "Fehlende Credits" },
          {
            field: "current_decision",
            label: "Vorläufige Entscheidung",
            className: "custom-width",
          },

          { field: "nationality", label: "Staatsangehörigkeit" },
          { field: "internal", label: "Internal" },
          { field: "last_edited", label: "Zuletzt Bearbeitet" },
          { field: "actions", label: "Aktionen" },
        ]}
        rows={paginatedRows}
        page={page}
        tableWidth="2400px"
        totalPages={totalPages}
        handleFirstPage={() => setPage(0)}
        handleLastPage={() => setPage(totalPages - 1)}
        handlePreviousPage={() => setPage((prev) => Math.max(prev - 1, 0))}
        handleNextPage={() =>
          setPage((prev) => Math.min(prev + 1, totalPages - 1))
        }
        handlePageClick={(pageNumber) => setPage(pageNumber)}
      />
    </div>
  );
};

export default RankingPage;
