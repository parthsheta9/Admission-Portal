import React, { useState, useEffect, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Header from "../AdminCommonComponents/Header";
import {
  editCompletedModuleAdmin,
  getObligations,
  getCompletedModules,
  editObligationAdmin,
  deleteCompletedModules,
  getSatisfiedRequirements,
  getSatisfiedRequirement,
  deleteObligation,
} from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import { v4 as uuidv4 } from "uuid";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import ButtonGroup from "./ButtonGroup";
import EditModuleModal from "./EditModuleModal";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useUniversityData } from "../../../contexts/UniversityData";
import { useToastError } from "../../../contexts/ToastErrorContext";
import LoadingAnimation from "../../User_Pages/LoadingAnimation/LoadingAnimation";

const ModuleCertificate = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [rowsData, setRowsData] = useState([]);
  const rowsPerPage = 10;
  const { showToastError, showToastSuccess } = useToastError();
  const [showDropdown, setShowDropdown] = useState(false);
  const { subjectName } = useParams();
  const [editingModuleName, setEditingModuleName] = useState("");
  const { getUniversityName, isLoading: uniLoading } = useUniversityData();
  const application_id = localStorage.getItem("application_id");
  const requirement_id = localStorage.getItem("requirement_id");

  const [columns, setColumns] = useState({
    Modulname: true,
    Credits: true,
    Universität: true,
    Level: true,
    Niveu: true,
    "Teilbereich 1": true,
    "Teilbereich 2": true,
    Eintragende: true,
  });

  const {
    data: completedModules,
    isError,
    isLoading,
  } = useQuery({
    queryKey: ["completedModules", application_id, requirement_id],
    queryFn: () => getCompletedModules(application_id, requirement_id),
    enabled: Boolean(application_id && requirement_id),
  });

  const {
    data: obligationsData,
    isError: obligationsDataError,
    isLoading: obligationsDataLoading,
  } = useQuery({
    queryKey: ["obligationsData", application_id, requirement_id],
    queryFn: () => getObligations(application_id, requirement_id),
    enabled: Boolean(application_id && requirement_id),
  });

  const { data: satReq } = useQuery({
    queryKey: ["satisfiedReqData", application_id],
    queryFn: () => getSatisfiedRequirements(application_id),
    enabled: !!application_id,
  });

  const { data: satSingleReq } = useQuery({
    queryKey: ["satSingleReqData", application_id, requirement_id],
    queryFn: () => getSatisfiedRequirement(application_id, requirement_id),
    enabled: !!application_id && !!requirement_id,
  });

  console.log("satSingleReq", satSingleReq);

  const queryClient = useQueryClient();

  const editMutation = useMutation({
    mutationFn: editCompletedModuleAdmin,
    onSuccess: () => {
      queryClient.invalidateQueries(["completedModules"]);
      showToastSuccess("Daten erfolgreich aktualisiert!");
      setIsEditModalOpen(false);
    },
    onError: (err) => {
      console.error(err);
      showToastError("Fehler beim Speichern.");
    },
  });

  const editObligationMutation = useMutation({
    mutationFn: editObligationAdmin,
    onSuccess: () => {
      queryClient.invalidateQueries(["obligationsData"]);
      showToastSuccess("Obligation erfolgreich aktualisiert!");
      setIsEditModalOpen(false);
    },
    onError: (err) => {
      console.error(err);
      showToastError("Fehler beim Speichern der Obligation.");
    },
  });

  const deleteCompletedMutation = useMutation({
    mutationFn: deleteCompletedModules,
    onSuccess: (_, { id }) => {
      showToastSuccess("Completed module deleted");
      queryClient.invalidateQueries(["completedModules"]);
      // also remove from UI immediately:
      setRowsData(rowsData.filter((r) => r.id !== id));
    },
    onError: (err) => showToastError("Failed to delete completed module"),
  });

  const deleteObligationMutation = useMutation({
    mutationFn: deleteObligation,
    onSuccess: (_, { id }) => {
      showToastSuccess("Obligation deleted");
      queryClient.invalidateQueries(["obligationsData"]);
      setRowsData(rowsData.filter((r) => r.id !== id));
    },
    onError: (err) => showToastError("Failed to delete obligation"),
  });

  const subjectList = satReq?.data?.map((item) => item.requirement_name) || [];

  useEffect(() => {
    if (uniLoading) return;

    const completedMapped = (completedModules?.data || []).map((item) => ({
      Modulname: item.module_name,
      Credits: item.credits,
      id: item.id,
      requirement_id: item.requirement_id,
      skills_id: item.skills_id,
      creator_id: item.creator_id,
      university_id: item.university_id,
      Universität: getUniversityName(item.university_id),
      Eintragende: item.creator_name,
      Niveu: item.scientific_level,
      Teilbereich_1: item.requirement_part_accepted ? "Yes" : "No",
      Teilbereich_2: item.requirement_sub_part_accepted ? "Yes" : "No",
    }));

    const obligationsMapped = (obligationsData?.data || []).map((item) => ({
      id: item.id,
      requirement_id: item.requirement_id,
      Modulnummer: item.module_number,
      Modulname: item.module_name,
      Credits: item.credits,
      Universität: "Georg-August-Universität Göttingen",
      Eintragende: item.creator_name,
      Niveu: item.scientific_level,
      deadline: item.deadline,
      Teilbereich_1: item.fulfils_part ? "Yes" : "No",
      Teilbereich_2: item.fulfils_sub_part ? "Yes" : "No",
      isNew: true,
    }));

    const merged = [...completedMapped, ...obligationsMapped];
    console.log("Merged rowsData:", merged);
    setRowsData(merged);
  }, [
    completedModules?.data,
    obligationsData?.data,
    uniLoading,
    getUniversityName,
  ]);

  const summaryRows = useMemo(() => {
    if (!satSingleReq?.data) return [];

    const d = satSingleReq.data;
    const renderIcon = (fulfilled) =>
      fulfilled ? (
        <i
          className="fas fa-check-circle"
          style={{ color: "green", fontSize: "1.2rem" }}
          title="Fulfilled"
        />
      ) : (
        <i
          className="fas fa-times-circle"
          style={{ color: "red", fontSize: "1.2rem" }}
          title="Not Fulfilled"
        />
      );

    return [
      {
        Bereich: d.requirement_name,
        Notwendig: d.requirement_credits,
        Akzeptiert: `${d.module_credits} (${d.level_module_credits ?? 0})`,
        Auflagen: d.obligation_credits,
        Verbleibend: d.remaining_credits,
        Erfüllt: renderIcon(d.credits_satisfied),
        _rowStyle: { fontWeight: "bold" },
      },
      {
        Bereich: d.part_name,
        Notwendig: d.part_credits ?? "-",
        Akzeptiert: `${d.part_module_credits ?? 0} (${
          d.part_level_module_credits ?? 0
        })`,
        Auflagen: d.part_obligation_credits,
        Verbleibend: d.part_remaining_credits ?? "-",
        Erfüllt: renderIcon(d.part_credits_satisfied),
      },
      {
        Bereich: d.sub_part_name,
        Notwendig: d.sub_part_credits ?? "-",
        Akzeptiert: `${d.sub_part_module_credits ?? 0} (${
          d.sub_part_level_module_credits ?? 0
        })`,
        Auflagen: d.sub_part_obligation_credits,
        Verbleibend: d.sub_part_remaining_credits ?? "-",
        Erfüllt: renderIcon(d.sub_part_credits_satisfied),
      },
    ];
  }, [satSingleReq]);

  const summaryColumns = [
    { label: "Bereich", field: "Bereich" },
    { label: "Notwendig", field: "Notwendig" },
    { label: "Akzeptiert", field: "Akzeptiert" },
    { label: "Auflagen", field: "Auflagen" },
    { label: "Verbleibend", field: "Verbleibend" },
    { label: "Erfüllt", field: "Erfüllt" },
  ];

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const handleSaveEdit = async (formData) => {
    const original = rowsData[editingIndex];
    console.log("original", original);
    console.log("formData", formData);

    if (original.isNew) {
      // obligation payload

      const obli_id = uuidv4();

      const obligationPayload = {
        id: formData.id,
        requirement_id: requirement_id,
        application_id: application_id,
        module_name: formData.Modulname,
        module_number: formData.Modulnummer,
        credits: Number(formData.Credits),
        scientific_level: formData.Niveu,
        fulfils_part: !!formData.Part,
        fulfils_sub_part: !!formData.SubPart,
        status: formData.status,
        deadline: formData.deadline,
        last_edited: new Date().toISOString(),
      };
      console.log("obligationPayload", obligationPayload);

      return editObligationMutation.mutateAsync(obligationPayload);
    } else {
      // completed‐module payload
      const completedPayload = {
        id: original.id,
        requirement_id: original.requirement_id,
        skills_id: original.skills_id,
        university_id: original.university_id,
        module_name: formData.Modulname,
        credits: Number(formData.Credits),
        scientific_level: formData.Niveu,
        requirement_accepted: true,
        requirement_part_accepted: !!formData.Part,
        requirement_sub_part_accepted: !!formData.SubPart,
        creator_id: original.creator_id,
        last_edited: new Date().toISOString(),
      };
      return editMutation.mutateAsync(completedPayload);
    }
  };

  const totalPages = 5;

  const paginatedRows = rowsData
    .slice(page * rowsPerPage, (page + 1) * rowsPerPage)
    .map((row, index) => {
      const absoluteIndex = page * rowsPerPage + index;
      return {
        ...row,
        Universität: row.Universität || row.Modulnummer || "", // ✅ dynamic rendering
        "Teilbereich 1": (
          <input
            type="checkbox"
            checked={row.Teilbereich_1 === "Yes"}
            onChange={() => {
              const updatedRows = [...rowsData];
              updatedRows[absoluteIndex].Teilbereich_1 =
                row.Teilbereich_1 === "Yes" ? "No" : "Yes";
              setRowsData(updatedRows);
            }}
          />
        ),
        "Teilbereich 2": (
          <input
            type="checkbox"
            checked={row.Teilbereich_2 === "Yes"}
            onChange={() => {
              const updatedRows = [...rowsData];
              updatedRows[absoluteIndex].Teilbereich_2 =
                row.Teilbereich_2 === "Yes" ? "No" : "Yes";
              setRowsData(updatedRows);
            }}
          />
        ),

        Level: (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "5px",
              width: "100%",
            }}
          >
            <div style={{ marginRight: "18px" }}>
              <ButtonGroup type="decision" document="Motivation" />
            </div>
            <ButtonGroup
              type="manage"
              document="Motivation"
              showViewButton={false}
              onEdit={() => {
                setEditingIndex(absoluteIndex);
                setEditingModuleName(row.Modulname || "Neue Auflage");
                setIsEditModalOpen(true);
              }}
            />

            <button
              className="course-manage-btn"
              style={{
                backgroundColor: "#d9534f",
                color: "white",
                padding: "6px 12px",
                marginLeft: "15px",
              }}
              onClick={() => {
                const payload = { id: row.id };
                if (row.isNew) {
                  deleteObligationMutation.mutate(payload);
                } else {
                  deleteCompletedMutation.mutate(payload);
                }
              }}
            >
              <i className="fas fa-trash" />
            </button>
          </div>
        ),
        _rowStyle: row.isNew ? { backgroundColor: "#e6f7e6" } : {},
      };
    });

  const handleCheckboxChange = (column) => {
    setColumns((prev) => ({ ...prev, [column]: !prev[column] }));
  };

  const handleFirstPage = () => setPage(0);
  const handleLastPage = () => setPage(totalPages - 1);
  const handlePreviousPage = () => setPage((prev) => Math.max(prev - 1, 0));
  const handleNextPage = () =>
    setPage((prev) => Math.min(prev + 1, totalPages - 1));
  const handlePageClick = (newPage) => setPage(newPage);

  const handleBack = () => {
    navigate("/faculty/Bewerbungsverwaltung");
  };

  if (isLoading || obligationsDataLoading) {
    return (
      <div>
        <LoadingAnimation />
      </div>
    );
  }

  return (
    <div>
      <div>
        <Header
          headerDescription="View of module and language information"
          buttons={[
            {
              text: "Back to Applicant view",
              onClick: handleBack,
              type: "button",
              bgColor: "#337AB7",
              style: { width: "250px" },
            },
          ]}
        >
          <label
            style={{
              color: "black",
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
            }}
          >
            Editing of:
          </label>
          <select
            className="dynamic-input-element"
            style={{ width: "100%", minWidth: "400px" }}
          >
            <option value="Please select the study program">
              Please select the area
            </option>
            <option value="FinTaxAcc">FinTaxAcc</option>
            <option value="MathEcoStat">MathEcoStat</option>
          </select>
        </Header>
      </div>

      <div
        style={{
          maxWidth: "1250px",
          display: "flex",
          margin: "0 auto",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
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
            placeholder="Search..."
            className="dynamic-input-element"
          />
          <button
            style={{ height: "50px", width: "50px" }}
            className="course-manage-btn course-manage-btn-primary"
          >
            <i className="fas fa-search fa-lg"></i>
          </button>
          <div>
            <button
              type="button"
              onClick={() => setShowDropdown(!showDropdown)}
              className="btn btn-secondary dropdown-toggle"
              style={{ width: "45px", borderColor: "grey", height: "50px" }}
            >
              <i className="fas fa-caret-down fa-lg"></i>
            </button>
            {showDropdown && (
              <ul
                className="dropdown-menu"
                style={{ padding: "10px", width: "200px" }}
              >
                {Object.keys(columns).map((key) => (
                  <div key={key}>
                    <label>
                      <input
                        type="checkbox"
                        checked={columns[key]}
                        onChange={() => handleCheckboxChange(key)}
                        style={{ marginRight: "8px" }}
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
        <div
          style={{
            maxWidth: "1250px",
            display: "flex",
            marginTop: "40px",
            marginBottom: "40px",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {subjectName && (
            <h2
              style={{
                color: "#31708f",
                marginTop: "30px",
                width: "1450px",
                textAlign: "center",
              }}
            >
              Module Certificate View for: <br /> <strong>{subjectName}</strong>
            </h2>
          )}
        </div>

        {satSingleReq && (
          <div style={{ maxWidth: "800px", margin: "2rem auto" }}>
            <h2
              style={{
                color: "#31708f",
                textAlign: "center",
              }}
            >
              Detailansicht der Anforderung
            </h2>
            <DynamicTable
              columns={summaryColumns}
              rows={summaryRows}
              page={0}
              totalPages={1}
              tableWidth="1500px"
            />
          </div>
        )}

        <DynamicTable
          columns={Object.entries(columns)
            .filter(([, isVisible]) => isVisible)
            .map(([field]) => ({
              label: field.replace(/([A-Z])/g, " $1"),
              field,
            }))}
          rows={paginatedRows}
          page={page}
          totalPages={totalPages}
          tableWidth="2200px"
          handleFirstPage={handleFirstPage}
          handleLastPage={handleLastPage}
          handlePreviousPage={handlePreviousPage}
          handleNextPage={handleNextPage}
          handlePageClick={handlePageClick}
        />
        <EditModuleModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleSaveEdit}
          initialData={{
            ...rowsData[editingIndex],
            Part: rowsData[editingIndex]?.Teilbereich_1 === "Yes",
            SubPart: rowsData[editingIndex]?.Teilbereich_2 === "Yes",
          }}
          moduleTitle={editingModuleName}
          availableSubjects={subjectList}
        />

        <button
          onClick={() => {
            const newModule = {
              Modulnummer: "",
              Credits: 0,
              Universität: "",
              Eintragende: "Admin",
              isNew: true,
            };
            const newRows = [...rowsData, newModule];
            setRowsData(newRows);
            const newIndex = newRows.length - 1;
            setEditingIndex(newIndex);
            setEditingModuleName("Neue Auflage");
            setIsEditModalOpen(true);
          }}
          style={{
            backgroundColor: "#5BC0DE",
            color: "white",
            marginTop: "20px",
            padding: "10px 20px",
            fontWeight: "bold",
            width: "300px",
            borderRadius: "5px",
            fontSize: "22px",
            marginTop: "50px",
          }}
          className="continue-btn"
        >
          Auflagen hinzufügen
        </button>
      </div>
    </div>
  );
};

export default ModuleCertificate;
