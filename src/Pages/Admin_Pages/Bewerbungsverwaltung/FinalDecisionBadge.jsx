import React, { useState } from "react";

const metaForDecision = (type) => {
  const s = (type || "").toLowerCase().trim();
  switch (s) {
    case "suitable":
      return { bg: "#5cb85c", icon: "fas fa-check-circle", label: "Suitable" };
    case "unsuitable":
      return {
        bg: "#d9534f",
        icon: "fas fa-times-circle",
        label: "Unsuitable",
      };
    case "accepted":
      return { bg: "#0275d8", icon: "fas fa-thumbs-up", label: "Accepted" };
    case "conditionally accepted":
      return {
        bg: "#f0ad4e",
        icon: "fas fa-exclamation-circle",
        label: "Conditionally Accepted",
      };
    case "rejected":
      return { bg: "#6c757d", icon: "fas fa-ban", label: "Rejected" };
    default:
      return { bg: "#999", icon: "fas fa-info-circle", label: type || "—" };
  }
};

const SIZE = {
  sm: { h: 24, py: 3, px: 10, fs: 12 },
  md: { h: 30, py: 6, px: 12, fs: 13.5 },
  lg: { h: 38, py: 9, px: 14, fs: 15.5 },
};

const FinalDecisionBadge = ({
  decision,
  size = "md",
  showIcon = true,
  maxWidth = 200,
  minWidth = 130,
}) => {
  const [open, setOpen] = useState(false);

  if (!decision || !decision.type) {
    return (
      <span
        style={{
          display: "inline-block",
          color: "#999",
          fontStyle: "italic",
        }}
      >
        —
      </span>
    );
  }

  const { bg, icon, label } = metaForDecision(decision.type);
  const { h, py, px, fs } = SIZE[size] || SIZE.md;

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
        {showIcon && <i className={icon} style={{ color: "#fff" }} />}
        <span>{label}</span>
      </button>

      {open && (
        <div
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
            style={{
              width: "700px",
              maxWidth: "90vw",
              background: "#fff",
              borderRadius: "10px",
              padding: "50px 44px",
              position: "relative",
            }}
          >
            <button
              onClick={() => setOpen(false)}
              style={{
                position: "absolute",
                right: 15,
                top: 12,
                background: "transparent",
                border: "none",
                fontSize: 20,
                cursor: "pointer",
              }}
              title="Schließen"
            >
              ❌
            </button>

            <h3
              style={{
                marginTop: 0,
                marginBottom: 12,
                fontSize: "24px",
                padding: "20px",
              }}
            >
              Vorläufige Entscheidung:{" "}
              <span style={{ color: bg }}>{decision.type}</span>
            </h3>

            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                lineHeight: 1.6,
                border: "1px solid #ddd",
              }}
            >
              <tbody>
                {Object.entries(decision)
                  .filter(([key]) => !["id", "application_id"].includes(key))
                  .map(([key, value]) => (
                    <tr key={key}>
                      <td
                        style={{
                          fontWeight: "bold",
                          textTransform: "capitalize",
                          padding: "6px 10px",
                          borderBottom: "1px solid #eee",
                          width: "55%",
                          textAlign: "left",
                          fontSize: "20px",
                        }}
                      >
                        {key.replaceAll("_", " ")}
                      </td>
                      <td
                        style={{
                          padding: "6px 10px",
                          borderBottom: "1px solid #eee",
                          fontSize: "20px",
                        }}
                      >
                        {value === null || value === ""
                          ? "—"
                          : typeof value === "boolean"
                          ? value
                            ? "Ja"
                            : "Nein"
                          : String(value)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
};

export default FinalDecisionBadge;
