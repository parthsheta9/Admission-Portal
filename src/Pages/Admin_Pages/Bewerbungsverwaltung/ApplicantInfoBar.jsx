import { useQuery } from "@tanstack/react-query";
import { getApplications } from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import FinalDecisionBadge from "./FinalDecisionBadge";

const ApplicantInfoBar = () => {
  const application_id = localStorage.getItem("application_id");
  const firstName = localStorage.getItem("applicant_firstname");
  const lastName = localStorage.getItem("applicant_lastname");

  const selectedProgram = localStorage.getItem("admin.selectedProgram.wiwi");
  const selectedSemester = localStorage.getItem("admin.selectedSemester.wiwi");
  console.log(selectedProgram, selectedSemester);
  const { data: applications } = useQuery({
    queryKey: ["applications", selectedProgram, selectedSemester],
    queryFn: () => getApplications(selectedProgram, selectedSemester),
    enabled: !!(selectedProgram && selectedSemester),
  });

  const currentApp = applications?.data?.find(
    (app) => String(app.id) === String(application_id),
  );

  if (!firstName) return null;

  return (
    <div
      style={{
        backgroundColor: "#d9edf7",
        color: "#31708f",
        padding: "10px 40px",
        display: "flex",
        justifyContent: "center",
        gap: "255px",
        alignItems: "center",
        fontSize: "22px",
        fontWeight: "bold",
        borderBottom: "1px solid #bce8f1",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <i
          className="fas fa-user-circle"
          style={{ marginRight: "15px", fontSize: "30px" }}
        ></i>
        <span>
          Aktuell ausgewähltes Profil: {firstName} {lastName}
        </span>
      </div>

      {currentApp && (
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <span
            style={{
              fontSize: "18px",
              textTransform: "uppercase",
              opacity: 0.8,
            }}
          >
            Entscheidung:
          </span>
          <FinalDecisionBadge
            decision={currentApp.final_decision}
            applicationId={currentApp.id}
            size="lg"
          />
        </div>
      )}
    </div>
  );
};

export default ApplicantInfoBar;
