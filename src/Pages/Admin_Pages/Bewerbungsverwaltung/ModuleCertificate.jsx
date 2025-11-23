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
import { useAuth } from "../../../contexts/AuthContext";

const ModuleCertificate = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [rowsData, setRowsData] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { user } = useAuth();
  const [editingIndex, setEditingIndex] = useState(null);
  const [createType, setCreateType] = useState(null);
  const rowsPerPage = 10;
  const { showToastError, showToastSuccess } = useToastError();
  const [showDropdown, setShowDropdown] = useState(false);
  const { subjectName } = useParams();
  const [editingModuleName, setEditingModuleName] = useState("");
  const { getUniversityName, isLoading: uniLoading } = useUniversityData();
  const application_id = localStorage.getItem("application_id");
  const requirement_id = localStorage.getItem("requirement_id");
  const subjectColField = "subjectName"; // field key used in rows
  const subjectColLabel = subjectName || "Subject";

  const [columns, setColumns] = useState({
    Modulname: true,
    Credits: true,
    Universität: true,
    [subjectColField]: true,
    Niveau: true,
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
    console.log(completedModules);
    const completedMapped = (completedModules?.data || []).map((item) => ({
      Modulname: item.module_name,
      Credits: item.credits,
      id: item.id,
      requirement_id: item.requirement_id,
      skills_id: item.skills_id,
      creator_id: user.id,
      university_id: item.university_id,
      Universität: getUniversityName(item.university_id),
      Eintragende: item.creator_name,
      Niveau: item.scientific_level,
      Accepted: item.requirement_accepted,
      Teilbereich_1: item.requirement_part_accepted ? "Yes" : "No",
      Teilbereich_2: item.requirement_sub_part_accepted ? "Yes" : "No",
      rowType: "completed",
    }));

    const obligationsMapped = (obligationsData?.data || []).map((item) => ({
      id: item.id,
      requirement_id: item.requirement_id,
      Modulnummer: item.module_number,
      Modulname: item.module_name,
      Credits: item.credits,
      Universität: "Georg-August-Universität Göttingen",
      Eintragende: item.creator_name,
      Niveau: item.scientific_level,
      deadline: item.deadline,
      Teilbereich_1: item.fulfils_part ? "Yes" : "No",
      Teilbereich_2: item.fulfils_sub_part ? "Yes" : "No",
      isNew: true,
      Accepted: undefined,
      rowType: "obligation",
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

  const handleSaveEdit = async (formData) => {
    const base = editingIndex != null ? rowsData[editingIndex] ?? {} : {};
    const merged = { ...base, ...formData };
    console.log(formData);
    if (createType === "completed") {
      const completedPayload = {
        requirement_id,
        skills_id: merged.skills_id ?? null,
        university_id: formData.university_id ?? null,
        module_name: formData.Modulname,
        credits: Number(formData.Credits),
        scientific_level: formData.Niveau,
        requirement_accepted: !!formData.Accepted,
        requirement_part_accepted: !!formData.Part,
        requirement_sub_part_accepted: !!formData.SubPart,
        creator_id: user.id,
        last_edited: new Date().toISOString(),
      };
      console.log(completedPayload);
      await editMutation.mutateAsync(completedPayload);
      setCreateType(null);
      return;
    }

    if (createType === "obligation") {
      const obligationPayload = {
        requirement_id,
        application_id,
        module_name: formData.Modulname,
        module_number: formData.Modulnummer,
        credits: Number(formData.Credits),
        scientific_level: formData.Niveau,
        fulfils_part: !!formData.Part,
        fulfils_sub_part: !!formData.SubPart,
        status: formData.status,
        deadline: formData.deadline,
        last_edited: new Date().toISOString(),
      };
      await editObligationMutation.mutateAsync(obligationPayload);
      setCreateType(null);
      return;
    }

    // UPDATE paths (we have an existing row)
    const original = rowsData[editingIndex];
    if (!original) return;

    if (original.rowType === "obligation") {
      const obligationPayload = {
        id: formData.id ?? original.id,
        requirement_id,
        application_id,
        module_name: formData.Modulname,
        module_number: formData.Modulnummer,
        credits: Number(formData.Credits),
        scientific_level: formData.Niveau,
        fulfils_part: !!formData.Part,
        fulfils_sub_part: !!formData.SubPart,
        status: formData.status,
        deadline: formData.deadline,
        last_edited: new Date().toISOString(),
      };
      return editObligationMutation.mutateAsync(obligationPayload);
    }

    const completedPayload = {
      id: original.id,
      requirement_id: original.requirement_id ?? requirement_id,
      skills_id: original.skills_id,
      university_id: original.university_id,
      module_name: formData.Modulname,
      credits: Number(formData.Credits),
      scientific_level: formData.Niveau,
      requirement_accepted: formData.Accepted ?? original.Accepted ?? false,
      requirement_part_accepted: !!formData.Part,
      requirement_sub_part_accepted: !!formData.SubPart,
      creator_id: user.id,
      last_edited: new Date().toISOString(),
    };

    return editMutation.mutateAsync(completedPayload);
  };
  const defaultSkillsIdForRequirement = useMemo(() => {
    const list = completedModules?.data || [];
    const hit = list.find(
      (x) => x.requirement_id === requirement_id && x.skills_id
    );
    return hit?.skills_id ?? null;
  }, [completedModules?.data, requirement_id]);

  const totalPages = Math.ceil(rowsData.length/rowsPerPage);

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

        [subjectColField]: (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "5px",
              width: "100%",
            }}
          >
            <div style={{ marginRight: "18px" }}>
              {row.rowType !== "obligation" && (
                <ButtonGroup
                  type="decision"
                  document={row.Modulname || "Module"}
                  accepted={row.Accepted}
                  onDecide={async (nextAccepted) => {
                    const idx = absoluteIndex;
                    setRowsData((prev) => {
                      const clone = [...prev];
                      clone[idx] = { ...clone[idx], Accepted: nextAccepted };
                      return clone;
                    });
                    try {
                      await editMutation.mutateAsync({
                        id: row.id,
                        requirement_id: row.requirement_id,
                        skills_id: row.skills_id,
                        university_id: row.university_id,
                        module_name: row.Modulname,
                        credits: Number(row.Credits),
                        scientific_level: row.Niveau,
                        requirement_accepted: nextAccepted,
                        requirement_part_accepted: row.Teilbereich_1 === "Yes",
                        requirement_sub_part_accepted:
                          row.Teilbereich_2 === "Yes",
                        creator_id: user.id,
                        last_edited: new Date().toISOString(),
                      });
                    } catch {
                      setRowsData((prev) => {
                        const clone = [...prev];
                        clone[idx] = { ...clone[idx], Accepted: !nextAccepted };
                        return clone;
                      });
                    }
                  }}
                />
              )}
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
                if (row.rowType === "obligation") {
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
    navigate("/faculty/Bewerbungsverwaltung/module");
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
          headerDescription={subjectName}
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
            style={{ width: "100%", minWidth: "400px", height: "50px" }}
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
            placeholder="Suchen..."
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
<<<<<<< HEAD

=======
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
>>>>>>> 136f523 (Ranking and all the minor changes & Ready for testing)
        <DynamicTable
          columns={Object.entries(columns)
            .filter(([, isVisible]) => isVisible)
            .map(([field]) => ({
              field,
              label:
                field === subjectColField
                  ? subjectColLabel // header shows the URL’s subjectName
                  : field.replace(/([A-Z])/g, " $1"),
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
          onClose={() => {
            setIsEditModalOpen(false);
            setCreateType(null);
          }}
          onSave={handleSaveEdit}
          initialData={
            createType === "completed"
              ? {
                  Modulname: "",
                  Credits: 0,
                  Universität: "",
                  Niveau: "Low",
                  Part: false,
                  SubPart: false,
                  Accepted: false,
                  skills_id: defaultSkillsIdForRequirement,
                  isNew: false,
                }
              : createType === "obligation"
              ? {
                  Modulnummer: "",
                  Modulname: "",
                  Credits: 0,
                  Niveau: "Low",
                  Part: false,
                  SubPart: false,
                  status: "open",
<<<<<<< HEAD
                  deadline: "2100-01-01",
=======
                  deadline: "",
                  isNew: true,
>>>>>>> 136f523 (Ranking and all the minor changes & Ready for testing)
                }
              : {
                  ...rowsData[editingIndex],
                  Subject:
                    satReq?.data?.find(
                      (item) =>
                        item.requirement_id ==
                          rowsData[editingIndex]?.requirement_id ||
                        item.id == rowsData[editingIndex]?.requirement_id
                    )?.requirement_name || "",
                  Part: rowsData[editingIndex]?.Teilbereich_1 === "Yes",
                  SubPart: rowsData[editingIndex]?.Teilbereich_2 === "Yes",
                  Accepted: rowsData[editingIndex]?.Accepted ?? false,
                  skills_id:
                    rowsData[editingIndex]?.skills_id ??
                    defaultSkillsIdForRequirement,
                }
          }
          moduleTitle={editingModuleName}
          availableSubjects={subjectList}
        />
        <div style={{ display: "flex", gap: "100px" }}>
          <button
            onClick={() => {
              setCreateType("obligation");
              setEditingIndex(null);
              setEditingModuleName("Neue Auflage");
              setIsEditModalOpen(true);
            }}
            style={{
              backgroundColor: "#5BC0DE",
              color: "white",
              marginTop: "20px",
              padding: "10px 20px",
              fontWeight: "bold",
              width: "380px",
              borderRadius: "5px",
              fontSize: "22px",
              marginTop: "80px",
            }}
            className="continue-btn"
          >
            Auflagen hinzufügen
          </button>
          <button
            onClick={() => {
              setCreateType("completed");
              setEditingIndex(null); // not editing an existing row
              setEditingModuleName("Neues Modul");
              setIsEditModalOpen(true);
            }}
            className="continue-btn"
            style={{
              backgroundColor: "#5BC0DE",
              color: "white",
              marginTop: "12px",
              padding: "10px 20px",
              fontWeight: "bold",
              width: "380px",
              borderRadius: "5px",
              fontSize: "22px",
              marginTop: "80px",
            }}
          >
            Modul hinzufügen
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModuleCertificate;
