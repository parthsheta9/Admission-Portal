import React, { useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToastError } from "../../../contexts/ToastErrorContext";
import { updateFinalDecision } from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import "../../User_Pages/Courses/CommonComponents/SaveDataPopup.css";

const metaForDecision = (type) => {
  const s = (type || "").toLowerCase().trim();
  switch (s) {
    case "nicht entschieden":
    case "undetermined":
      return {
        bg: "#999999",
        icon: "fas fa-question-circle",
        label: "Nicht entschieden",
      };
    case "geeignet":
    case "suitable":
      return { bg: "#5cb85c", icon: "fas fa-check-circle", label: "Geeignet" };
    case "ungeeignet":
    case "unsuitable":
      return {
        bg: "#d9534f",
        icon: "fas fa-times-circle",
        label: "Ungeeignet",
      };
    case "zugelassen":
    case "accepted":
      return { bg: "#0275d8", icon: "fas fa-thumbs-up", label: "Zugelassen" };
    case "bedingt zugelassen":
    case "conditionally accepted":
      return {
        bg: "#f0ad4e",
        icon: "fas fa-exclamation-circle",
        label: "Bedingt zugelassen",
      };
    case "abgelehnt":
    case "rejected":
      return { bg: "#6c757d", icon: "fas fa-ban", label: "Abgelehnt" };
    case "auswahlgespräch":
    case "interview":
      return {
        bg: "#8E44AD",
        icon: "fas fa-comments",
        label: "Auswahlgespräch",
      };
    default:
      return { bg: "#999", icon: "fas fa-info-circle", label: type || "—" };
  }
};

const SIZE = {
  sm: { h: 24, py: 3, px: 10, fs: 12 },
  md: { h: 30, py: 6, px: 12, fs: 13.5 },
  lg: { h: 38, py: 9, px: 14, fs: 15.5 },
};

/** The keys that API accepts */
const ALLOWED_KEYS = [
  "id",
  "application_id",
  "type",
  "no_comparable_bachelor",
  "not_150_credits",
  "no_comparable_other_degree",
  "related_master_program",
  "failed_related_program",
  "no_appearance_to_interview",
  "acceptance_date",
  "enrollment_semester",
];

const BOOLEAN_FIELDS = new Set([
  "no_comparable_bachelor",
  "not_150_credits",
  "no_comparable_other_degree",
  "related_master_program",
  "failed_related_program",
  "no_appearance_to_interview",
]);

const DECISION_TYPES = [
  "Nicht entschieden",
  "Geeignet",
  "Ungeeignet",
  "Zugelassen",
  "Bedingt zugelassen",
  "Abgelehnt",
  "Auswahlgespräch",
];

const READ_ONLY_BOOLEANS = [
  ["qualification_not_sufficient", "Qualifikation nicht ausreichend"],
  ["no_language_proficiency", "Keine Sprachkenntnisse"],
  ["not_complete", "Nicht vollständig"],
  ["rank_too_low", "Rang zu niedrig"],
  ["final", "Final"],
];

const toYMD = (value) => {
  if (!value) return "";
  const d = new Date(value);
  //  YYYY-MM-DD
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

const fromInputDate = (value) => (value || "").trim(); //  YYYY-MM-DD

const inputBase = {
  width: "100%",
  height: 44,
  borderRadius: 8,
  border: "1px solid #D0D5DD",
  padding: "10px 12px",
  fontSize: 22,
  outline: "none",
  boxSizing: "border-box",
};

const labelStyle = {
  fontWeight: 600,
  color: "#344054",
  fontSize: 22,
};

const fieldHint = {
  fontSize: 22,
  color: "#667085",
  marginTop: 4,
};

const btn = {
  base: {
    height: 50,
    borderRadius: 8,
    fontWeight: 600,
    fontSize: 22,
    cursor: "pointer",
    padding: "0 16px",
  },
  secondary: {
    background: "#fff",
    color: "#344054",
    border: "1px solid #D0D5DD",
  },
  primary: {
    background: "#16A34A",
    color: "#fff",
    border: "1px solid #16A34A",
  },
};

const sanitizePayload = (raw) => {
  const out = {};
  for (const key of ALLOWED_KEYS) {
    let v = raw?.[key];

    if (BOOLEAN_FIELDS.has(key)) {
      v = Boolean(v);
    } else if (key === "enrollment_semester") {
      const n = Number(v);
      v = Number.isFinite(n) ? n : null;
    } else if (key === "acceptance_date") {
      v = v ? fromInputDate(v) : null; //   "YYYY-MM-DD" or null
    }

    out[key] = v;
  }
  return out;
};

const FinalDecisionBadge = ({
  decision,
  size = "md",
  showIcon = true,
  maxWidth = 300,
  minWidth = 130,
  applicationId,
}) => {
  const [open, setOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  // initial form values: only allowed keys +  safe defaults
  const initialValues = useMemo(() => {
    const base = sanitizePayload(decision || {});
    // Safe defaults if missing:
    return {
      id: decision?.id ?? null,
      application_id: applicationId ?? null,
      type: base.type || decision?.type || "Nicht entschieden",
      no_comparable_bachelor: !!base.no_comparable_bachelor,
      not_150_credits: !!base.not_150_credits,
      no_comparable_other_degree: !!base.no_comparable_other_degree,
      related_master_program: !!base.related_master_program,
      failed_related_program: !!base.failed_related_program,
      no_appearance_to_interview: !!base.no_appearance_to_interview,
      acceptance_date: base.acceptance_date ? toYMD(base.acceptance_date) : "",
      enrollment_semester:
        typeof base.enrollment_semester === "number"
          ? base.enrollment_semester
          : base.enrollment_semester
            ? Number(base.enrollment_semester)
            : "",
    };
  }, [decision?.id, decision?.application_id]);

  const [formValues, setFormValues] = useState(initialValues);

  const { showToastSuccess, showToastError } = useToastError();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (values) => {
      const payload = sanitizePayload(values);
      console.log(values);
      return updateFinalDecision(payload);
    },
    throwOnError: false,
    onSuccess: () => {
      showToastSuccess("Vorläufige Entscheidung erfolgreich gespeichert.");

      queryClient.invalidateQueries({ queryKey: ["applications"] });
      setOpen(false);
    },
    onError: () => {
      showToastError("Fehler beim Speichern.");
    },
  });

  if (!decision || !decision.type) {
    return (
      <span
        style={{ display: "inline-block", color: "#999", fontStyle: "italic" }}
      >
        —
      </span>
    );
  }
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setOpen(false);
      setIsClosing(false);
    }, 5000);
  };

  const { bg, icon, label } = metaForDecision(decision.type);
  const { h, py, px, fs } = SIZE[size] || SIZE.md;

  const setField = (key, value) =>
    setFormValues((prev) => ({ ...prev, [key]: value }));

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        title="Vorläufige Entscheidung anzeigen"
        style={{
          background: bg,
          border: "none",
          color: "#fff",
          height: h,
          padding: `${py}px ${px}px`,
          borderRadius: 999,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          cursor: "pointer",
          lineHeight: 1,
          fontWeight: 700,
          fontSize: fs,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          maxWidth,
          minWidth,
          justifyContent: "center",
        }}
      >
        {showIcon && (
          <i
            className={icon}
            style={{
              color: "#fff",
              fontSize: "1.5em",
              flexShrink: 0,
            }}
          />
        )}
        <span>{label}</span>
      </button>

      {open && (
        <div
          className={`overlay`}
          onClick={() => setOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`confirmation-dialog ${isClosing ? "closing" : ""}`}
            style={{
              width: "1000px",
              maxWidth: "92vw",
              background: "#fff",
              borderRadius: 12,
              top: "30%",
              left: "22%",
              right: "0%",
              bottom: "0%",
              margin: "auto",
              transform: "translate(-50%, -50%)",
              padding: 48,
              position: "relative",
              boxShadow:
                "0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)",
            }}
          >
            <button
              onClick={handleClose}
              style={{
                position: "absolute",
                right: 24,
                top: 22,
                background: "transparent",
                border: "none",
                fontSize: 22,
                cursor: "pointer",
              }}
              title="Schließen"
              aria-label="Schließen"
            >
              ❌
            </button>

            <h3
              style={{
                marginTop: 0,
                marginBottom: 48,
                fontSize: 42,
                fontWeight: 700,
                color: "#101828",
              }}
            >
              Vorläufige Entscheidung bearbeiten
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
              }}
            >
              {/* Type */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={labelStyle}>Entscheidung</label>
                <select
                  value={formValues.type}
                  onChange={(e) => setField("type", e.target.value)}
                  style={{ ...inputBase, background: "#fff" }}
                >
                  {DECISION_TYPES.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              {/* Acceptance date */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={labelStyle}>Zulassungsdatum</label>
                <input
                  type="date"
                  value={formValues.acceptance_date || ""}
                  onChange={(e) => setField("acceptance_date", e.target.value)}
                  style={{ ...inputBase, background: "#fff" }}
                />
                <div style={fieldHint}>Format: JJJJ-MM-TT</div>
              </div>

              {/* Enrollment semester */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={labelStyle}>Einschreibesemester</label>
                <input
                  type="number"
                  min={1}
                  step={1}
                  placeholder="z. B. 1"
                  value={formValues.enrollment_semester ?? ""}
                  onChange={(e) =>
                    setField(
                      "enrollment_semester",
                      e.target.value === "" ? "" : Number(e.target.value),
                    )
                  }
                  style={{ ...inputBase, background: "#fff" }}
                />
              </div>

              {/* Boolean toggles */}
              {[
                ["no_comparable_bachelor", "Kein vergleichbarer Bachelor"],
                ["not_150_credits", "Nicht 150 Credits"],
                [
                  "no_comparable_other_degree",
                  "Kein vergleichbarer anderer Abschluss",
                ],
                ["related_master_program", "Verwandter Masterstudiengang"],
                [
                  "failed_related_program",
                  "Verwandten Studiengang nicht bestanden",
                ],
                [
                  "no_appearance_to_interview",
                  "Nicht zum Interview erschienen",
                ],
              ].map(([key, labelText]) => (
                <div
                  key={key}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    border: "1px solid #E5E7EB",
                    borderRadius: 10,
                    padding: "10px 12px",
                  }}
                >
                  <input
                    id={key}
                    type="checkbox"
                    checked={!!formValues[key]}
                    onChange={(e) => setField(key, e.target.checked)}
                    style={{
                      width: 18,
                      height: 18,
                      accentColor: "#16A34A",
                      cursor: "pointer",
                    }}
                  />
                  <label htmlFor={key} style={{ ...labelStyle, margin: 0 }}>
                    {labelText}
                  </label>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
              }}
            >
              {READ_ONLY_BOOLEANS.map(([key, labelText]) => (
                <div
                  key={key}
                  style={{
                    display: "flex",
                    minWidth: "150px",
                    alignItems: "center",
                    gap: 20,
                    marginRight: "50px",
                    border: "1px solid #eaecf0",
                    backgroundColor: "#f9fafb",
                    borderRadius: 10,
                    padding: "10px 12px",
                    marginTop: "44px",
                  }}
                >
                  {decision[key] ? (
                    <i
                      className="fas fa-check-square"
                      style={{ color: "#666", fontSize: "20px" }}
                    />
                  ) : (
                    <i
                      className="far fa-square"
                      style={{ color: "#ccc", fontSize: "20px" }}
                    />
                  )}
                  <label
                    style={{
                      ...labelStyle,
                      margin: 0,
                      fontSize: 18,
                      color: "#666",
                    }}
                  >
                    {labelText}
                  </label>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 88,
              }}
            >
              <button
                onClick={() => setOpen(false)}
                style={{ ...btn.base, ...btn.secondary }}
                disabled={mutation.isLoading}
              >
                Schließen
              </button>
              <button
                onClick={() => mutation.mutate(formValues)}
                style={{ ...btn.base, ...btn.primary }}
                disabled={mutation.isLoading}
                title="Speichern"
              >
                {mutation.isLoading ? "Speichern…" : "Speichern"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FinalDecisionBadge;
