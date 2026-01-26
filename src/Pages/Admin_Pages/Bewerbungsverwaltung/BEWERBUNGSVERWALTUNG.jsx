// BEWERBUNGSVERWALTUNG.jsx
import React, { useState, useEffect, useMemo } from "react";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import Header from "../AdminCommonComponents/Header";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  getProgramAndSemester,
  getApplications,
  getRanking,
} from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import { useAuth } from "../../../contexts/AuthContext";
import StatusBadge from "./StatusBadge";
import FinalDecisionBadge from "./FinalDecisionBadge";
import RankingTable from "./RankingTable";

const BEWERBUNGSVERWALTUNG = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [isRankingTableVisible, setIsRankingTableVisible] = useState(false);
  const { user } = useAuth();
  const rowsPerPage = 10;

  const [statusFilter, setStatusFilter] = useState("");
  const [decisionFilter, setDecisionFilter] = useState("");
  const [internalFilter, setInternalFilter] = useState("");

  const [showDropdown, setShowDropdown] = useState(false);
  const [row, setRow] = useState([]);

  // exact columns + order you wanted
  const columns = [
    { field: "application_number", label: "Bewerbungsnummer" },
    { field: "firstname", label: "Vorname" },
    { field: "lastname", label: "Nachname" },
    { field: "status", label: "Status" },
    { field: "missing_credits", label: "Fehlende Credits" },
    { field: "current_decision", label: "Vorläufige Entscheidung" },
    { field: "nationality", label: "Staatsangehörigkeit" },
    { field: "internal", label: "Intern" },
    { field: "last_edited", label: "Zuletzt Bearbeitet" },
    { field: "actions", label: "Aktionen" },
  ];

  // visibility toggle state for dropdown
  const [visible, setVisible] = useState(() =>
    Object.fromEntries(columns.map((c) => [c.field, true])),
  );

  const faculty = "wiwi";

  const PROGRAM_KEY = "admin.selectedProgram.wiwi";
  const SEMESTER_KEY = "admin.selectedSemester.wiwi";

  const [selectedProgram, setSelectedProgram] = useState(
    () => localStorage.getItem(PROGRAM_KEY) || "",
  );
  const [selectedSemester, setSelectedSemester] = useState(
    () => localStorage.getItem(SEMESTER_KEY) || "",
  );

  // Persist both to localStorage with ONE effect
  useEffect(() => {
    localStorage.setItem(PROGRAM_KEY, selectedProgram || "");
    localStorage.setItem(SEMESTER_KEY, selectedSemester || "");
  }, [selectedProgram, selectedSemester]);

  const isAuthenticated = user?.id && user?.role;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["programSemester", faculty],
    queryFn: () => getProgramAndSemester(faculty),
    enabled: !!isAuthenticated,
    retry: (failureCount, err) =>
      err?.response?.status === 401 ? false : failureCount < 3,
    onError: (err) => {
      console.error("Failed to fetch program and semester data:", err);
    },
  });

  const { data: applications } = useQuery({
    queryKey: ["applications", selectedProgram, selectedSemester],
    queryFn: () => getApplications(selectedProgram, selectedSemester),
    enabled: Boolean(selectedProgram && selectedSemester),
    keepPreviousData: true,
  });

  const { data: ranking } = useQuery({
    queryKey: ["ranking", selectedProgram, selectedSemester],
    queryFn: () => getRanking(selectedProgram, selectedSemester),
    enabled: Boolean(selectedProgram && selectedSemester),
    keepPreviousData: true,
  });
  console.log(ranking);
  useEffect(() => {
    const apps = applications?.data;
    console.log(apps, "applications");
    if (!Array.isArray(apps) || apps.length === 0) {
      setRow([]);
      return;
    }

    setRow(
      apps.map((r) => ({
        application_id: r.id,
        application_number: r.application_number,
        firstname: r.firstname,
        lastname: r.lastname,
        _status_value: r.status ?? "",
        _decision_value:
          typeof r.final_decision === "string"
            ? r.final_decision
            : r.final_decision?.type ?? "",
        _internal_value: Boolean(r.internal),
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
            applicationId={r.id}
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
        actions: renderEditingButtons(r.id),
      })),
    );
  }, [applications]);

  const statusOptions = useMemo(() => {
    const values = new Set(
      row
        .map((r) => r._status_value)
        .filter((v) => v !== null && v !== undefined && String(v).trim() !== "")
        .map((v) => String(v))
    );
    return Array.from(values).sort((a, b) => a.localeCompare(b, "de"));
  }, [row]);

  const decisionOptions = useMemo(() => {
    const values = new Set(
      row
        .map((r) => r._decision_value)
        .filter((v) => v !== null && v !== undefined && String(v).trim() !== "")
        .map((v) => String(v))
    );
    return Array.from(values).sort((a, b) => a.localeCompare(b, "de"));
  }, [row]);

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

      {/* Work Related Data 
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
      </Link>*/}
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

  // filter rows by search (app number, first, last, nationality)
  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const statusQ = String(statusFilter || "").trim().toLowerCase();
    const decisionQ = String(decisionFilter || "").trim().toLowerCase();
    const internalQ = String(internalFilter || "").trim().toLowerCase();

    return row
      .filter((r) => {
        if (statusQ && String(r._status_value || "").toLowerCase() !== statusQ) {
          return false;
        }
        if (
          decisionQ &&
          String(r._decision_value || "").toLowerCase() !== decisionQ
        ) {
          return false;
        }
        if (internalQ === "internal" && !r._internal_value) return false;
        if (internalQ === "external" && r._internal_value) return false;
        return true;
      })
      .filter((r) => {
        if (!q) return true;
        return [r.application_number, r.firstname, r.lastname, r.nationality]
          .map((v) => String(v || "").toLowerCase())
          .some((v) => v.includes(q));,
      });
  }, [row, search, statusFilter, decisionFilter, internalFilter]);

  // pagination on filtered rows
  const totalPages = Math.max(1, Math.ceil(filteredRows.length / rowsPerPage));
  const paginatedRows = useMemo(
    () => filteredRows.slice(page * rowsPerPage, (page + 1) * rowsPerPage),
    [filteredRows, page],
  );

  const visibleColumns = useMemo(
    () => columns.filter((c) => visible[c.field]),
    [columns, visible],
  );

  const toggleColumn = (field) =>
    setVisible((prev) => ({ ...prev, [field]: !prev[field] }));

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

  return (
    <div>
      <Header
        headerDescription="Filter auswählen"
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
          {data?.data?.programs?.map((program) => (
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
          {data?.data?.semesters?.map((sem) => (
            <option key={sem.id} value={sem.id}>
              {sem.description_de}
            </option>
          ))}
        </select>
      </Header>

      <div>
        <div style={{ display: "flex", justifyContent: "center", gap: "50px" }}>
          <div>
            <p
              style={{
                textAlign: "center",
                fontWeight: "bold",
                fontSize: "20px",
                color: "#777777",
                marginTop: "60px",
              }}
            >
              Liste aller zu bearbeitenden Bewerbungen
            </p>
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
              <div style={{ display: "flex", alignItems: "center", gap: "0px" }}>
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
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(0);
                }}
                style={{ width: "250px", height: "50px" }}
              >
                <option value="">Status: Alle</option>
                {statusOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <select
                className="dynamic-input-element"
                value={decisionFilter}
                onChange={(e) => {
                  setDecisionFilter(e.target.value);
                  setPage(0);
                }}
                style={{ width: "320px", height: "50px" }}
              >
                <option value="">Vorläufige Entscheidung: Alle</option>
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

          <div
            style={{
              marginTop: "20px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Link to="/faculty/Bewerbungsverwaltung/ranking">
              <button
                className="continue-btn"
                style={{
                  margin: "20px",
                  padding: "10px 20px",
                  backgroundColor: "#337AB7",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "22px",
                  maxWidth: "300px",
                  marginTop: "50px",
                }}
              >
                Ranking Anzeigen
              </button>
            </Link>
          </div>
        </div>
        {isRankingTableVisible ? (
          <RankingTable
            selectedProgram={selectedProgram}
            selectedSemester={selectedSemester}
          />
        ) : (
          <div>{/* Existing Bewerbungsverwaltung code here */}</div>
        )}

        <DynamicTable
          columns={visibleColumns}
          rows={paginatedRows}
          page={page}
          totalPages={totalPages}
          tableWidth="2400px"
          sortable={true}
          handleFirstPage={() => setPage(0)}
          handleLastPage={() => setPage(totalPages - 1)}
          handlePreviousPage={() => setPage((prev) => Math.max(prev - 1, 0))}
          handleNextPage={() =>
            setPage((prev) => Math.min(prev + 1, totalPages - 1))
          }
          handlePageClick={(pageNumber) => setPage(pageNumber)}
        />
        <div style={{ height: "500px" }}></div>
      </div>
    </div>
  );
};

export default BEWERBUNGSVERWALTUNG;
