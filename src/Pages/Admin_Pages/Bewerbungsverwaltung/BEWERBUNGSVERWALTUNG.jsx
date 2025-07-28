// BEWERBUNGSVERWALTUNG.jsx
import React, { useState, useEffect } from "react";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import Header from "../AdminCommonComponents/Header";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import StatusModal, { getStatusButton } from "./StatusModal";
import {
  getProgramAndSemester,
  getApplications,
} from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import { useAuth } from "../../../contexts/AuthContext";

const BEWERBUNGSVERWALTUNG = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const { user } = useAuth();
  const rowsPerPage = 10;
  const [openForm, setOpenForm] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(null);
  const [editingRow, setEditingRow] = useState(null);
  const [programs, setPrograms] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [selectedProgram, setSelectedProgram] = useState("");
  const [selectedSemester, setSelectedSemester] = useState("");
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [row, setRow] = useState([]);

  const [columns, setColumns] = useState({
    firstName: true,
    lastName: true,
    applicationNumber: true,
    nationality: true,
    statusText: true,
    missingCredits: true,
    currentDecision: true,
    status: true,
    lastEdited: true,
    editing: true,
  });

  const totalPages = Math.ceil(row.length / rowsPerPage);
  const paginatedRows = row.slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  console.log(user);
  const faculty = "wiwi";
  const isAuthenticated = user?.id && user?.role;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["programSemester", faculty],
    queryFn: () => getProgramAndSemester(faculty),
    enabled: isAuthenticated && !!user?.id && !!user?.role,
    retry: (failureCount, error) => {
      //  401 errors handled by interceptor
      if (error?.response?.status === 401) {
        return false;
      }
      return failureCount < 3;
    },
    onError: (error) => {
      console.error("Failed to fetch program and semester data:", error);
    },
  });

  const { data: applications, refetch: refetchApplications } = useQuery({
    queryKey: ["applications"],
    queryFn: () => getApplications(selectedProgram, selectedSemester),
    enabled: false,
  });

  useEffect(() => {
    // Give some time for auth context to initialize
    const timer = setTimeout(() => {
      setIsCheckingAuth(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (data) {
      console.log("program & semester", data);
    }
  }, [data]);

  useEffect(() => {
    const apps = applications?.data;
    console.log("apps", apps);
    if (!Array.isArray(apps) || apps.length === 0) return;

    setRow(
      apps.map((row, idx) => ({
        application_id: row.id,
        firstName: row.firstname,
        lastName: row.lastname,
        applicationNumber: row.application_number,
        nationality: row.nationality,
        statusText: row.status_text,
        missingCredits: row.missing_credits,
        currentDecision: row.current_decision,
        status: getStatusButton(row.status, () =>
          openStatusModal(idx, row.status)
        ),
        lastEdited: new Date(row.last_edited).toLocaleString("de-DE"),
        editing: renderEditingButtons(idx, row.id),
      }))
    );
  }, [applications]);

  const handleChooseClick = () => {
    if (selectedProgram && selectedSemester) {
      refetchApplications();
    }
  };

  const renderEditingButtons = (index, applicantion_id) => (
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
        onClick={() => localStorage.setItem("application_id", applicantion_id)}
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
        onClick={() => localStorage.setItem("application_id", applicantion_id)}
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
        onClick={() => localStorage.setItem("application_id", applicantion_id)}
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
        onClick={() => localStorage.setItem("application_id", applicantion_id)}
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
        onClick={() => localStorage.setItem("application_id", applicantion_id)}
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
        onClick={() => localStorage.setItem("application_id", applicantion_id)}
      >
        <button
          className="course-manage-btn icon-btn"
          style={{ background: "#5bc0de" }}
          title="List von Auflage(Module)"
        >
          <i className="fas fa-font fa-lg" style={{ color: "#fff" }}></i>
        </button>
      </Link>
    </div>
  );

  const openStatusModal = (rowIndex, currentStatus) => {
    setEditingRow(rowIndex + page * rowsPerPage);
    setCurrentStatus(currentStatus);
    setShowStatusModal(true);
  };

  const closeModal = () => {
    setShowStatusModal(false);
    setEditingRow(null);
    setCurrentStatus(null);
  };

  const saveStatus = (newStatus) => {
    const updatedRows = [...row];
    updatedRows[editingRow] = {
      ...updatedRows[editingRow],
      status: newStatus,
      lastEdited: new Date().toLocaleDateString("de-DE"),
    };
    setRow(updatedRows);
    closeModal();
  };

  const rowsWithFeatures = paginatedRows.map((row, index) => ({
    ...row,
    status: getStatusButton(row.status, () =>
      openStatusModal(index, row.status)
    ),
    editing: renderEditingButtons(index, row.application_id),
  }));

  const handleCheckboxChange = (column) => {
    setColumns((prev) => ({ ...prev, [column]: !prev[column] }));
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

  return (
    <div>
      <Header
        headerDescription="Filter auswählen"
        buttons={[
          {
            text: "Auswählen",
            onClick: handleChooseClick,
            type: "button",
            bgColor: "#5Bc0DE",
            style: { width: "150px" },
          },
        ]}
      >
        <select
          className="dynamic-input-element"
          onChange={(e) => setSelectedProgram(e.target.value)}
          style={{ width: "100%", minWidth: "500px" }}
        >
          <option value="Please select the study program">
            Bitte Studiengang auswählen
          </option>
          {data?.data?.programs?.map((program) => (
            <option key={program.id} value={program.id}>
              {program.name_en}
            </option>
          ))}
        </select>
        <select
          className="dynamic-input-element"
          onChange={(e) => setSelectedSemester(e.target.value)}
          style={{ width: "100%", minWidth: "400px" }}
        >
          <option value="Please select the Semester">
            Bitte Semester auswählen
          </option>

          {data?.data?.semesters?.map((sem) => (
            <option key={sem.id} value={sem.id}>
              {sem.description_en}
            </option>
          ))}
        </select>
      </Header>

      <div>
        <p
          style={{
            textAlign: "center",
            fontWeight: "bold",
            fontSize: "20px",
            color: "#777777",
            marginTop: "20px",
          }}
        >
          Liste aller zu bearbeitenden Bewerbungen
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="dynamic-input-element"
            style={{ width: "250px", height: "44px" }}
            placeholder="Search..."
          />
          <button className="course-manage-btn course-manage-btn-primary">
            <i className="fas fa-search fa-lg"></i>
          </button>
          <div>
            <button
              className="btn btn-secondary dropdown-toggle"
              type="button"
              onClick={() => setShowDropdown(!showDropdown)}
              style={{ width: "45px", borderColor: "grey", height: "44px" }}
            >
              <i className="fas fa-caret-down fa-lg"></i>
            </button>
            {showDropdown && (
              <ul className="dropdown-menu" style={{ padding: "10px" }}>
                {Object.keys(columns).map((key) => (
                  <div key={key}>
                    <label>
                      <input
                        type="checkbox"
                        checked={columns[key]}
                        onChange={() => handleCheckboxChange(key)}
                        style={{ margin: "5px" }}
                      />
                      {key
                        .replace(/([A-Z])/g, " $1")
                        .replace(/^./, (str) => str.toUpperCase())}
                    </label>
                  </div>
                ))}
              </ul>
            )}
          </div>
        </div>
        <DynamicTable
          columns={[
            { field: "firstName", label: "Vorname" },
            { field: "lastName", label: "Nachname" },
            { field: "applicationNumber", label: "Bewerbungsnummer" },
            { field: "nationality", label: "Staatsangehörigkeit" },
            { field: "currentDecision", label: "Vorläufige Entscheidung" },
            { field: "missingCredits", label: "Fehlende Credits" },
            { field: "status", label: "Status" },
            { field: "statusText", label: "Offene Aufgaben" },
            { field: "lastEdited", label: "Zuletzt Bearbeitet" },
            { field: "editing", label: "Bearbeitung" },
          ]}
          rows={rowsWithFeatures}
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
        <StatusModal
          isOpen={showStatusModal}
          onClose={closeModal}
          currentStatus={currentStatus}
          onSave={saveStatus}
        />
      </div>
    </div>
  );
};

export default BEWERBUNGSVERWALTUNG;
