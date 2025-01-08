import React, { useState } from "react";

const FileUploadComponent = () => {
  const [germanLanguageCertificate, setGermanLanguageCertificate] =
    useState(null);
  const [gradingSystemDescription, setGradingSystemDescription] =
    useState(null);

  const handleGermanLanguageCertificateChange = (event) => {
    const file = event.target.files[0];
    setGermanLanguageCertificate(file);
  };

  const handleGradingSystemDescriptionChange = (event) => {
    const file = event.target.files[0];
    setGradingSystemDescription(file);
  };

  const handleUpload = () => {
    // Implement your file upload logic here for both files
    if (germanLanguageCertificate) {
      console.log(
        `Uploading German Language Certificate: ${germanLanguageCertificate.name}`
      );
      // Add your upload logic here (e.g., using a file upload API)
    }

    if (gradingSystemDescription) {
      console.log(
        `Uploading Grading System Description: ${gradingSystemDescription.name}`
      );
      // Add your upload logic here (e.g., using a file upload API)
    }
  };

  return (
    <div style={{ marginTop: "70px" }}>
      <h2>Data Upload Options</h2>
      <div>
        <label>
          German Language Certificate:
          <input type="file" onChange={handleGermanLanguageCertificateChange} />
        </label>
      </div>
      <div>
        <label>
          Description of the Grading System:
          <input type="file" onChange={handleGradingSystemDescriptionChange} />
        </label>
      </div>
      <div>
        <button onClick={handleUpload}>Upload</button>
      </div>
    </div>
  );
};

export default FileUploadComponent;
