// StatusBadge.jsx
import React, { useState } from "react";

// map status -> color + icon + short label
const metaFor = (status) => {
  const s = (status || "").toLowerCase().trim();
  switch (s) {
    case "submitted":
      return { bg: "#5cb85c", icon: "fas fa-paper-plane", short: "Eingereicht" };
    case "in edit":
      return { bg: "#f0ad4e", icon: "fas fa-edit", short: "In Bearbeitung" };
    case "missing documents":
      return {
        bg: "#d9534f",
        icon: "fas fa-exclamation-triangle",
        short: "Fehlende Dokumente",
      };
    case "withdrawn":
      return { bg: "#777", icon: "fas fa-ban", short: "Zurückgezogen" };
    case "postponed":
      return { bg: "#5bc0de", icon: "fas fa-clock", short: "Zurückgestellt" };
    case "decided":
      return { bg: "#337ab7", icon: "fas fa-gavel", short: "Entschieden" };
    case "new document":
      return { bg: "#6610f2", icon: "fas fa-file-upload", short: "Neue Dokumente" };
    case "follow-up":
      return {
        bg: "#20c997",
        icon: "fas fa-clipboard-check",
        short: "Follow-up",
      };
    default:
      return { bg: "#999", icon: "fas fa-info-circle", short: status || "—" };
  }
};

// sizes
const SIZE = {
  sm: { h: 24, py: 3, px: 10, fs: 12 },
  md: { h: 30, py: 6, px: 12, fs: 13.5 },
  lg: { h: 38, py: 9, px: 14, fs: 15.5 }, // bigger
};

const StatusBadge = ({
  status,
  statusList = [],
  size = "md", // default bigger
  showIcon = true, // default show icon
  maxWidth = 180, // wider so text fits
  minWidth = 120, // keep it readable
}) => {
  const [open, setOpen] = useState(false);
  const { bg, icon, short } = metaFor(status);
  const { h, py, px, fs } = SIZE[size] || SIZE.md;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        title={status || "Status"}
        className="status-badge"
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
        <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
          {short}
        </span>
      </button>

      {open && (
        <div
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
            style={{
              width: "700px",
              maxWidth: "90vw",
              background: "#fff",
              borderRadius: "10px",
              padding: "20px 24px",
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
            <h3 style={{ marginTop: 0, marginBottom: 12 }}>
              Status:&nbsp;
              <span style={{ color: "#337ab7" }}>{status || "—"}</span>
            </h3>
            {Array.isArray(statusList) && statusList.length ? (
              <ul style={{ paddingLeft: 18, margin: 0, lineHeight: 1.7 }}>
                {statusList.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            ) : (
              <p style={{ margin: 0, color: "#666" }}>
                Keine zusätzlichen Hinweise verfügbar.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default StatusBadge;
