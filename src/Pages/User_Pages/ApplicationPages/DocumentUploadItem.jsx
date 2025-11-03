import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import InfoImage from "../../../Resources/info.png";
import CircularProgress from "@mui/material/CircularProgress";

function DocumentUploadItem({
  doc,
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
    onDrop: (acceptedFiles) => onDropFile(acceptedFiles, doc.id),
    accept: { "application/pdf": [".pdf"] },
    multiple: false,
  });
  const isMissing = missingDocs.some((missingDoc) => missingDoc.id === doc.id);

  const uploadedFile =
    uploadedFiles[doc.id] ||
    getCallDocs.find((d) => d.document_id === doc.id)?.file;

  const isUploaded = uploadedFile ? true : false;

  const [showTooltip, setShowTooltip] = useState(false);
  const [fileName, setFileName] = useState(null); // Track the selected file name
  const [isUploading, setIsUploading] = useState(false);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name); // Set the file name when a file is selected
    } else {
      setFileName(null); // Reset when no file is chosen
    }
    handleFileChange(e, doc.id); // Notify parent component of the file change
  };

  const handleUploadFile = async (file) => {
    setIsUploading(true); // Show the spinner while uploading
    try {
      await handleFileChange(file); // Pass to parent method to upload file
    } finally {
      setIsUploading(false); // Hide the spinner once the upload is complete
    }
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
            {/* Tooltip that appears on hover */}
            {showTooltip && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: "0",
                  minWidth: "400px",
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
              onChange={(e) => handleCheckboxChange(e, doc.id)}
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
            {/* Hidden file input */}
            <input
              {...getInputProps()}
              style={{ display: "none" }}
              type="file"
              accept="application/pdf"
              onChange={handleFileSelect}
            />

            {/* Custom label to display "Choose file" or selected file name */}
            <label
              htmlFor={`fileInput-${doc.id}`}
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
        {/* Upload Progress */}
        {progress > 0 && progress < 100 && (
          <div
            style={{
              width: "100%",
              backgroundColor: "#f1f1f1",
              borderRadius: "6px",
              marginTop: "10px",
              height: "20px",
              position: "relative",
              overflow: "hidden",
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
                fontSize: "14px",
                fontWeight: "bold",
              }}
            >
              {progress}%
            </span>
          </div>
        )}

        {progress === 100 && (
          <div
            style={{ marginTop: "10px", color: "#5cb85c", fontWeight: "bold" }}
          >
            ✅ {t("UPLOAD_COMPLETE") || "Upload complete"}
          </div>
        )}
      </div>
    </div>
  );
}

export default DocumentUploadItem;
