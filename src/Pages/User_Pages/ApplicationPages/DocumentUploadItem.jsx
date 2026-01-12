import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import InfoImage from "../../../Resources/info.png";
import CircularProgress from "@mui/material/CircularProgress";

function DocumentUploadItem({
  doc,
  docKey,
  onDropFile,
  handleFileChange,
  handleCheckboxChange,
  uploadedFiles,
  getCallDocs,
  mandatory,
  missingDocs,
  askExisting,
  progress = 0,
  t,
}) {
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: (acceptedFiles) => onDropFile(acceptedFiles),
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
  });

  const isMissing = missingDocs.some(
    (missingDoc) =>
      (missingDoc.parentId
        ? `${missingDoc.parentId}_${missingDoc.id}`
        : missingDoc.id) === docKey
  );
  const isUploaded = !!uploadedFiles[doc.uniqueId] || !!doc.file;

  const [showTooltip, setShowTooltip] = useState(false);
  const [fileName, setFileName] = useState(null); // Track the selected file name

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      handleFileChange(e, doc);
    } else {
      setFileName(null);
    }
  };

  const renderFormattedDescription = (text) => {
    if (!text) return null;

    const highlightedText = text.replace(
      /(150 ECTS|ECTS|Credits|Durchschnittsnote|Übersetzung|Leistungsnachweis|Modulhandbuch|Modulbeschreibungen)/gi,
      (match) => `<strong>${match}</strong>`
    );

    return (
      <div
        style={{
          fontSize: "16px",
          lineHeight: "1.6",
          color: "#444",
          whiteSpace: "pre-wrap",
        }}
        dangerouslySetInnerHTML={{ __html: highlightedText }}
      />
    );
  };
  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "left",
          padding: "20px",
          borderRadius: "8px",
          marginBottom: "20px",
          textAlign: "center",
          gap: "15px",
          border: isMissing ? "2px solid red" : "1px solid #ced4da",
          backgroundColor: isMissing ? "#f8d7da" : "white",
        }}
      >
        {/* Title & Info Icon */}
        <div className="header-docupload">
          <div style={{ display: "flex", justifyContent: "center" }}>
            <p style={{ fontSize: "28px", fontWeight: "bold" }}>{doc.label}</p>
            {mandatory && (
              <span
                style={{
                  color: "red",
                  marginLeft: "8px",
                  fontSize: "24px",
                  fontWeight: "bold",
                  marginTop: "20px",
                  margin: "10px 20px 0px 10px",
                }}
              >
                *
              </span>
            )}
          </div>

          <div
            style={{ marginTop: "8px", position: "relative" }}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <img src={InfoImage} width="30" height="30" alt="Info" />
            {showTooltip && (
              <div
                style={{
                  position: "absolute",
                  top: "125%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "600px",
                  maxWidth: "90vw",
                  padding: "20px",
                  backgroundColor: "#ffffff",
                  borderRadius: "8px",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                  zIndex: "9999",
                  border: "1px solid #dcdde1",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "12px",
                    color: "#3498db",
                    borderBottom: "1px solid #f1f2f6",
                    paddingBottom: "8px",
                  }}
                >
                  <img src={InfoImage} width="20" height="20" alt="info" />
                  <span
                    style={{
                      fontWeight: "bold",
                      fontSize: "26px",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {t("DETAILS") || "Information"}
                  </span>
                </div>

                {renderFormattedDescription(doc.description)}

                <div
                  style={{
                    position: "absolute",
                    top: "-10px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "0",
                    height: "0",
                    borderLeft: "10px solid transparent",
                    borderRight: "10px solid transparent",
                    borderBottom: "10px solid #ffffff",
                  }}
                />
              </div>
            )}
          </div>
        </div>

        {/* File already uploaded checkbox */}
        {!isUploaded && askExisting && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "left",
              gap: "8px",
              visibility: uploadedFiles[doc.id] ? "hidden" : "visible",
            }}
          >
            <input
              type="checkbox"
              checked={doc.existing}
              onChange={(e) => handleCheckboxChange(e, doc)}
              style={{
                width: "20px",
                height: "20px",
                marginTop: "7px",
              }}
            />
            <label style={{ fontSize: "30px" }}>
              {doc.label} {""}
              {t("ALREADY_UPLOADED")}{" "}
            </label>
          </div>
        )}

        {/* Show file input only when no file is uploaded */}
        {!isUploaded && !doc.existing && (
          <div
            {...getRootProps()}
            className="input-group"
            style={{ width: "100%" }}
          >
            <input
              {...getInputProps()}
              style={{ display: "none" }}
              type="file"
              accept="application/pdf"
              onChange={handleFileSelect}
            />

            <label
              style={{
                fontSize: "24px",
                padding: "20px",
                width: "95%",
                backgroundColor: "#f1f1f1",
                textAlign: "center",
                borderRadius: "8px",
                border: "1px solid #ced4da",
                cursor: "pointer",
                display: "inline-block",
                wordBreak: "break-word",
                minHeight: "40px",
              }}
            >
              {fileName ? fileName : t("NO_FILE_CHOSEN")}
            </label>

            <p style={{ margin: "20px", fontSize: "20px" }}>
              {t("DRAG_DROP_OR_CLICK")}
            </p>
          </div>
        )}

        {progress > 0 && progress < 100 && (
          <div
            style={{
              width: "100%",
              backgroundColor: "#f1f1f1",
              borderRadius: "6px",
              height: "20px",
              position: "relative",
              overflow: "hidden",
              marginTop: "10px",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                backgroundColor: "#5cb85c",
                transition: "width 0.3s ease",
              }}
            />
            <span
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                color: "#333",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {progress}%
            </span>
          </div>
        )}

        {progress === 100 && (
          <div
            style={{
              marginTop: "10px",
              color: "#5cb85c",
              fontWeight: "bold",
              textAlign: "center",
            }}
          >
            {t("FILE_UPLOADED")} ✅
          </div>
        )}
      </div>
    </div>
  );
}

export default DocumentUploadItem;
