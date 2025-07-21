import React, { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Header from "../AdminCommonComponents/Header";
import {
  editCompletedModuleAdmin,
  getObligations,
  getCompletedModules,
  editObligationAdmin,
} from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import ButtonGroup from "./ButtonGroup";
import EditModuleModal from "./EditModuleModal";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useUniversityData } from "../../../contexts/UniversityData";
import { useToastError } from "../../../contexts/ToastErrorContext";
import LoadingAnimation from "../../User_Pages/LoadingAnimation/LoadingAnimation";

const ModuleCertificate = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const subjectList = location.state?.subjectList || [];
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const rowsPerPage = 10;
  const { showToastError, showToastSuccess } = useToastError();
  const [showDropdown, setShowDropdown] = useState(false);
  const { subjectName } = useParams();
  const [editingModuleName, setEditingModuleName] = useState("");
  const { getUniversityName, isLoading: uniLoading } = useUniversityData();
  const application_id = localStorage.getItem("application_id");
  console.log(application_id);
  const requirement_id = localStorage.getItem("requirement_id");
  console.log(requirement_id);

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

  useEffect(() => {
    if (
      !isLoading &&
      !uniLoading &&
      !obligationsDataLoading &&
      completedModules?.data &&
      obligationsData?.data
    ) {
      const completedMapped = completedModules.data.map((item) => ({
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

      const obligationsMapped = obligationsData.data.map((item) => ({
        id: item.id,
        requirement_id: item.requirement_id,
        Modulnummer: item.module_number,
        Modulname: item.module_name,
        Credits: item.credits,
        Universität: "Georg-August-Universität Göttingen",
        Eintragende: item.creator_id,
        Niveu: item.scientific_level,
        Teilbereich_1: item.fulfils_part ? "Yes" : "No",
        Teilbereich_2: item.fulfils_sub_part ? "Yes" : "No",
        isNew: true,
      }));

      setRowsData([...completedMapped, ...obligationsMapped]);
    }
  }, [
    completedModules,
    isLoading,
    uniLoading,
    obligationsData,
    obligationsDataLoading,
    getUniversityName,
  ]);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const [rowsData, setRowsData] = useState([]);

  const handleSaveEdit = async (formData) => {
    const original = rowsData[editingIndex];

    if (original.isNew) {
      // obligation payload
      const obligationPayload = {
        id: original.id,
        requirement_id: original.requirement_id,
        application_id: original.application_id,
        module_name: formData.Modulname,
        module_number: formData.Modulnummer,
        credits: Number(formData.Credits),
        scientific_level: formData.Niveu,
        fulfils_part: !!formData.Part,
        fulfils_sub_part: !!formData.SubPart,
        status: original.status,
        last_edited: new Date().toISOString(),
      };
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
            {row.isNew && (
              <button
                className="course-manage-btn"
                style={{
                  backgroundColor: "#d9534f",
                  color: "white",
                  padding: "6px 12px",
                  marginLeft: "15px",
                }}
                onClick={() => {
                  setRowsData(
                    rowsData.filter((_, idx) => idx !== absoluteIndex)
                  );
                }}
              >
                <i className="fas fa-trash" />
              </button>
            )}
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

  if (isLoading || uniLoading) {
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
            <h2 style={{ color: "#31708f", marginTop: "30px" }}>
              Module Certificate View for: <strong>{subjectName}</strong>
            </h2>
          )}
        </div>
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
