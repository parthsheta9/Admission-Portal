import React, { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import Header from "../AdminCommonComponents/Header";
import {
  getProgramAndSemester,
  getRanking,
} from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import FinalDecisionBadge from "./FinalDecisionBadge";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../contexts/AuthContext";

const RankingPage = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("direct");
  const rowsPerPage = 50;
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [page, setPage] = useState(0);
  const navigate = useNavigate();
  const { user } = useAuth();

  const [selectedAction, setSelectedAction] = useState("");

  const isAuthenticated = user?.id && user?.role;

  const faculty = "wiwi";
  const PROGRAM_KEY = "admin.selectedProgram.wiwi";
  const SEMESTER_KEY = "admin.selectedSemester.wiwi";

  const [selectedProgram, setSelectedProgram] = useState(
    () => localStorage.getItem(PROGRAM_KEY) || "",
  );
  const [selectedSemester, setSelectedSemester] = useState(
    () => localStorage.getItem(SEMESTER_KEY) || "",
  );

  const [decisionFilter, setDecisionFilter] = useState("");
  const [internalFilter, setInternalFilter] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    localStorage.setItem(PROGRAM_KEY, selectedProgram || "");
    localStorage.setItem(SEMESTER_KEY, selectedSemester || "");
  }, [selectedProgram, selectedSemester]);

  const { data: programSemesterData } = useQuery({
    queryKey: ["programSemester", faculty],
    queryFn: () => getProgramAndSemester(faculty),
    enabled: !!isAuthenticated,
  });

  const columns = useMemo(
    () => [
      { field: "ranking", label: "Ranking" },
      { field: "application_number", label: "Bewerbungsnummer" },
      { field: "firstname", label: "Vorname" },
      { field: "lastname", label: "Nachname" },
      { field: "points_combination", label: "Punkte" },
      { field: "internal", label: "Intern" },
      { field: "national", label: "National" },
      {
        field: "final_decision",
        label: "Finale Entscheidung",
        className: "custom-width",
      },
      { field: "email", label: "E-Mail" },
    ],
    [],
  );

  const bulkActions = [
    { value: "", label: "--------" },
    { value: "mark_accepted", label: "Als akzeptiert markieren" },
    { value: "mark_rejected", label: "Als abgelehnt markieren" },
    { value: "send_email", label: "E-Mail an Bewerber senden" },
    { value: "export_csv", label: "Als CSV exportieren" },
    { value: "lock_applications", label: "Bewerbungen sperren" },
  ];

  const [visible, setVisible] = useState(() =>
    Object.fromEntries(columns.map((c) => [c.field, true])),
  );

  const visibleColumns = useMemo(
    () => columns.filter((c) => visible[c.field]),
    [columns, visible],
  );

  const toggleColumn = (field) =>
    setVisible((prev) => ({ ...prev, [field]: !prev[field] }));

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

  const decisionOptions = useMemo(() => {
    const values = new Set(
      rawRanking
        .map((r) =>
          typeof r.final_decision === "string"
            ? r.final_decision
            : (r.final_decision?.type ?? ""),
        )
        .filter((v) => v !== null && v !== undefined && String(v).trim() !== "")
        .map((v) => String(v)),
    );
    return Array.from(values).sort((a, b) => a.localeCompare(b, "de"));
  }, [rawRanking]);

  const filteredRanking = useMemo(() => {
    const q = search.trim().toLowerCase();
    const decisionQ = String(decisionFilter || "")
      .trim()
      .toLowerCase();
    const internalQ = String(internalFilter || "")
      .trim()
      .toLowerCase();

    return rawRanking
      .filter((r) => {
        const decisionValue =
          typeof r.final_decision === "string"
            ? r.final_decision
            : (r.final_decision?.type ?? "");
        if (
          decisionQ &&
          String(decisionValue || "").toLowerCase() !== decisionQ
        ) {
          return false;
        }
        const isInternal = Boolean(r.internal);
        if (internalQ === "internal" && !isInternal) return false;
        if (internalQ === "external" && isInternal) return false;
        return true;
      })
      .filter((r) => {
        if (!q) return true;
        return [r.application_number, r.firstname, r.lastname, r.email]
          .map((v) => String(v || "").toLowerCase())
          .some((v) => v.includes(q));
      });
  }, [rawRanking, search, decisionFilter, internalFilter]);

  const isAllSelected = useMemo(
    () =>
      filteredRanking.length > 0 &&
      filteredRanking.every((item) => selectedIds.has(item.id)),
    [filteredRanking, selectedIds],
  );
  const mappedRows = useMemo(() => {
    return filteredRanking.map((r) => ({
      select: (
        <input
          type="checkbox"
          checked={selectedIds.has(r.id)}
          onChange={() => toggleSelect(r.id)}
          style={{ width: "22px", height: "22px", cursor: "pointer" }}
        />
      ),
      ranking: r.ranking ?? "—",
      application_number: r.application_number,
      firstname: r.firstname,
      lastname: r.lastname,
      points_combination: r.points_combination ?? "—",
      internal: r.internal ? "Ja" : "Nein",
      national: r.national ? "Ja" : "Nein",
      final_decision: (
        <FinalDecisionBadge
          decision={r.final_decision}
          applicationId={r.id}
          size="lg"
          showIcon
        />
      ),
      email: r.email ?? "—",
    }));
  }, [filteredRanking, selectedIds]);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(mappedRows.length / rowsPerPage)),
    [mappedRows.length],
  );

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
        filteredRanking.forEach((item) => next.delete(item.id));
        return next;
      });
    } else {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        filteredRanking.forEach((item) => next.add(item.id));
        return next;
      });
    }
  };

  const handleBatchAction = () => {
    if (!selectedAction || selectedIds.size === 0) return;

    const ids = Array.from(selectedIds);

    switch (selectedAction) {
      case "mark_accepted":
        console.log("Mark accepted:", ids);
        break;

      case "mark_rejected":
        console.log("Mark rejected:", ids);
        break;

      case "send_email":
        console.log("Send email:", ids);
        break;

      case "export_csv":
        console.log("Export CSV:", ids);
        break;

      case "lock_applications":
        console.log("Lock applications:", ids);
        break;

      default:
        return;
    }

    setSelectedAction("");
  };

  if (!isAuthenticated && !user) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <div>Checking authentication...</div>
      </div>
    );
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return (
      <p style={{ color: "red" }}>
        {error?.message || "Failed to load ranking"}
      </p>
    );
  }

  return (
    <div>
      <Header
        headerDescription="Filter auswählen"
        buttons={[
          {
            text: "Bewerbungsübersicht",
            onClick: () => navigate("/faculty/Bewerbungsverwaltung"),
            bgColor: "#337AB7",
          },
        ]}
      >
        <select
          className="dynamic-input-element"
          onChange={(e) => {
            setSelectedProgram(e.target.value);
            setPage(0);
          }}
          style={{ width: "100%", minWidth: "500px", height: "60px" }}
          value={selectedProgram}
        >
          <option value="">Bitte Studiengang auswählen</option>
          {programSemesterData?.data?.programs?.map((program) => (
            <option key={program.id} value={program.id}>
              {program.name_de}
            </option>
          ))}
        </select>
        <select
          className="dynamic-input-element"
          onChange={(e) => {
            setSelectedSemester(e.target.value);
            setPage(0);
          }}
          style={{ width: "100%", minWidth: "400px", height: "60px" }}
          value={selectedSemester}
        >
          <option value="">Bitte Semester auswählen</option>
          {programSemesterData?.data?.semesters?.map((sem) => (
            <option key={sem.id} value={sem.id}>
              {sem.description_de}
            </option>
          ))}
        </select>
      </Header>

      <div>
        <div style={{ maxWidth: "1500px", margin: "0 auto" }}>
          <h2
            style={{
              textAlign: "center",
              color: "#31708f",
              fontWeight: "bold",
              margin: "50px 0",
            }}
          >
            Ranking
          </h2>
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
            Interviews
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
            margin: "90px 60px 90px",
            padding: "15px 20px",

            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "45px",
            background: "#f7f7f7",
            border: "1px solid #ddd",
            borderRadius: "8px",
            background: selectedIds.size > 0 ? "#ff8d01ae" : "#f7f7f7",
            boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
          }}
        >
          <span style={{ fontWeight: "bold", color: "#555" }}>Aktion:</span>

          <select
            className="dynamic-input-element"
            value={selectedAction}
            onChange={(e) => setSelectedAction(e.target.value)}
            style={{ width: "280px", height: "45px" }}
          >
            {bulkActions.map((a) => (
              <option key={a.value} value={a.value}>
                {a.label}
              </option>
            ))}
          </select>

          <button
            onClick={handleBatchAction}
            disabled={!selectedAction || selectedIds.size === 0}
            style={{
              padding: "10px 22px",
              fontSize: "20px",
              fontWeight: "bold",
              height: "50px",
              backgroundColor:
                !selectedAction || selectedIds.size === 0 ? "#ccc" : "#337AB7",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor:
                !selectedAction || selectedIds.size === 0
                  ? "not-allowed"
                  : "pointer",
            }}
          >
            Ausführen
          </button>

          <span style={{ color: "#777" }}>
            {selectedIds.size} von {filteredRanking.length} ausgewählt
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "50px" }}>
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
                marginTop: "20px",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "0px" }}
              >
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(0);
                  }}
                  className="dynamic-input-element"
                  style={{ width: "250px", height: "50px" }}
                  placeholder="Suche..."
                />
              </div>
              <select
                className="dynamic-input-element"
                value={decisionFilter}
                onChange={(e) => {
                  setDecisionFilter(e.target.value);
                  setPage(0);
                }}
                style={{ width: "320px", height: "50px" }}
              >
                <option value="">Finale Entscheidung: Alle</option>
                {decisionOptions.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <select
                className="dynamic-input-element"
                value={internalFilter}
                onChange={(e) => {
                  setInternalFilter(e.target.value);
                  setPage(0);
                }}
                style={{ width: "200px", height: "50px" }}
              >
                <option value="">Intern: Alle</option>
                <option value="internal">Intern</option>
                <option value="external">Extern</option>
              </select>
              <div style={{ position: "relative", display: "inline-block" }}>
                <button
                  className="btn btn-primary dropdown-toggle"
                  type="button"
                  onClick={() => setShowDropdown(!showDropdown)}
                  style={{ width: "50px", height: "50px" }}
                  title="Spalten wählen"
                >
                  <i className="fas fa-list fa-lg"></i>
                </button>
                {showDropdown && (
                  <ul
                    className="dropdown-menu"
                    style={{
                      padding: "10px",
                      position: "absolute",
                      top: "100%",
                      right: 0,
                      left: "auto",
                      zIndex: 1000,
                      marginTop: "6px",
                      minWidth: "300px",
                      maxHeight: "400px",
                      overflowY: "auto",
                    }}
                  >
                    {columns.map((col) => (
                      <li key={col.field} style={{ listStyle: "none" }}>
                        <label
                          style={{
                            whiteSpace: "nowrap",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            lineHeight: 1,
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={!!visible[col.field]}
                            onChange={() => toggleColumn(col.field)}
                            style={{ margin: "5px" }}
                          />
                          {col.label}
                        </label>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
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
          ...visibleColumns,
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

      <div style={{ height: "600px" }}></div>
    </div>
  );
};

export default RankingPage;
