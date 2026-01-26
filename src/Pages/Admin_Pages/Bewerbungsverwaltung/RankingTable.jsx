import React, { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import { getRanking } from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import StatusBadge from "./StatusBadge";
import FinalDecisionBadge from "./FinalDecisionBadge";
import { Link, useNavigate } from "react-router-dom";

const RankingPage = () => {
  const [category, setCategory] = useState("direct");
  const rowsPerPage = 10;
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [page, setPage] = useState(0);
  const totalPages = 5;
  const navigate = useNavigate();
  const selectedProgram = localStorage.getItem("admin.selectedProgram.wiwi");
  const selectedSemester = localStorage.getItem("admin.selectedSemester.wiwi");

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

  const {
    data: rankingData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["ranking", selectedProgram, selectedSemester],
    queryFn: () => getRanking(selectedProgram, selectedSemester),
    enabled: Boolean(selectedProgram && selectedSemester),
    keepPreviousData: true,
  });

  const rawRanking = useMemo(
    () => rankingData?.data?.[category] || [],
    [rankingData, category],
  );

  const isAllSelected = useMemo(
    () =>
      rawRanking.length > 0 &&
      rawRanking.every((item) => selectedIds.has(item.id)),
    [rawRanking, selectedIds],
  );
  const mappedRows = useMemo(() => {
    return rawRanking.map((r) => ({
      select: (
        <input
          type="checkbox"
          checked={selectedIds.has(r.id)}
          onChange={() => toggleSelect(r.id)}
          style={{ width: "22px", height: "22px", cursor: "pointer" }}
        />
      ),
      application_number: r.application_number,
      firstname: r.firstname,
      lastname: r.lastname,
      status: (
        <StatusBadge status={r.status} statusList={r.status_list} size="lg" />
      ),
      missing_credits: r.missing_credits ?? "—",
      current_decision: (
        <FinalDecisionBadge
          decision={r.final_decision}
          applicationId={r.id}
          size="lg"
          showIcon
        />
      ),
      nationality: r.nationality ?? "—",
      internal: r.internal ? (
        <b>{r.matriculation_number}</b>
      ) : (
        <i className="fas fa-remove fa-lg" style={{ color: "red" }} />
      ),
      last_edited: r.last_edited
        ? new Date(r.last_edited).toLocaleString("de-DE")
        : "—",
      actions: renderEditingButtons(r.id),
    }));
  }, [rawRanking, selectedIds]);

  const paginatedRows = useMemo(
    () => mappedRows.slice(page * rowsPerPage, (page + 1) * rowsPerPage),
    [mappedRows, page],
  );

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    setPage(0);
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        rawRanking.forEach((item) => next.delete(item.id));
        return next;
      });
    } else {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        rawRanking.forEach((item) => next.add(item.id));
        return next;
      });
    }
  };

  const handleBatchAction = () => {
    console.log("Batch Action Triggered for IDs:", Array.from(selectedIds));
    alert(`Aktion für ${selectedIds.size} Bewerber gestartet.`);
  };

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
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginTop: "30px",
        }}
      >
        <button
          onClick={() => handleCategoryChange("direct")}
          style={{
            padding: "10px 30px",
            fontSize: "18px",
            cursor: "pointer",
            backgroundColor: category === "direct" ? "#5Cb85C" : "#f0f0f0",
            color: category === "direct" ? "#fff" : "#000",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        >
          Direkt
        </button>
        <button
          onClick={() => handleCategoryChange("interview")}
          style={{
            padding: "10px 30px",
            fontSize: "18px",
            cursor: "pointer",
            backgroundColor: category === "interview" ? "#337AB7" : "#f0f0f0",
            color: category === "interview" ? "#fff" : "#000",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        >
          Interview
        </button>
        <button
          onClick={() => handleCategoryChange("rejected")}
          style={{
            padding: "10px 30px",
            fontSize: "18px",
            cursor: "pointer",
            backgroundColor: category === "rejected" ? "#d9534f" : "#f0f0f0",
            color: category === "rejected" ? "#fff" : "#000",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        >
          Abgelehnt
        </button>
      </div>

      <div
        style={{
          margin: "60px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {selectedIds.size > 0 ? (
          <button
            onClick={handleBatchAction}
            style={{
              width: "100%",
              padding: "15px",
              backgroundColor: "#f0ad4e",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontSize: "20px",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            }}
          >
            Aktion für {selectedIds.size} ausgewählte Bewerber durchführen
          </button>
        ) : (
          <div
            style={{
              padding: "15px",
              textAlign: "center",
              color: "#999",
              border: "2px dashed #ddd",
              borderRadius: "8px",
            }}
          >
            Wählen Sie Bewerber aus der Liste aus, um eine Sammelaktion
            durchzuführen.
          </div>
        )}
      </div>
      <DynamicTable
        columns={[
          {
            field: "select",
            label: (
              <input
                type="checkbox"
                checked={isAllSelected}
                style={{ width: "22px", height: "22px", cursor: "pointer" }}
                onChange={toggleSelectAll}
              />
            ),
          },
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
