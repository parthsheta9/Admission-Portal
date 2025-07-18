import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import InfoImage from "../../../Resources/info.png";

function DocumentUploadItem({
  doc,
  onDropFile,
  handleFileChange,
  handleCheckboxChange,
  uploadedFiles,
  mandatory,
  t,
}) {
  // 1) Use the hook here (safe, because we only render one hook instance per component instance)
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: (acceptedFiles) => onDropFile(acceptedFiles, doc.id),
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
  });

  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "left",
          padding: "10px",
          borderRadius: "8px",
          marginBottom: "20px",
          textAlign: "center",
          gap: "15px",
        }}
      >
        {/* Title & Info Icon */}
        <div
          style={{
            display: "flex",
            alignItems: "left",
            justifyContent: "left",
            gap: "8px",
            position: "relative", // Important for positioning the tooltip
          }}
        >
          <p style={{ fontSize: "30px" }}>{doc.label}</p>
          {mandatory && (
            <span
              style={{
                color: "red",
                marginLeft: "8px",
                fontSize: "24px",
                fontWeight: "bold",
              }}
            >
              *
            </span>
          )}
          <div
            style={{ marginTop: "8px", position: "relative" }}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <img src={InfoImage} width="30" height="30" alt="Info" />

            {/* Tooltip that appears on hover */}
            {showTooltip && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: "0",
                  minWidth: "400px",
                  minHeigh: "100px",
                  padding: "20px",
                  textAlign: "left",
                  backgroundColor: "#f9f9f9",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                  zIndex: "1000",
                  fontSize: "20px",

                  color: "#333",
                }}
              >
                {doc.description}
              </div>
            )}
          </div>
        </div>
        {/* Checkbox */}
        <div
          style={{
            display: "flex",
            alignItems: "left",
            justifyContent: "left",
            gap: "8px",
          }}
        >
          <input
            type="checkbox"
            checked={doc.existing}
            onChange={(e) => handleCheckboxChange(e, doc.id)}
            style={{
              width: "20px",
              height: "20px",
              marginTop: "7px",
            }}
          />
          <label style={{ fontSize: "30px" }}>
            {doc.label} has already been uploaded
          </label>
        </div>
        {/* Dropzone & file input (only if not already uploaded) */}
        {!doc.existing && (
          <div {...getRootProps()} className="input-group">
            <input
              {...getInputProps()}
              style={{
                display: "block",
                fontSize: "25px",
                width: "100%",
                padding: ".375rem .75rem",
                fontWeight: "400",
                lineHeight: "1.5",
                color: "#212529",
                backgroundColor: "#fff",
                border: "1px solid #ced4da",
                borderRadius: ".25rem",
              }}
              type="file"
              className="form-control"
              accept="application/pdf"
              onChange={(e) => handleFileChange(e, doc.id)}
            />
            <p>Drag &amp; Drop a PDF here, or click to select one.</p>

            {/* Show selected file name */}
            {uploadedFiles[doc.id] && (
              <p className="uploaded-file">{uploadedFiles[doc.id].name}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default DocumentUploadItem;
