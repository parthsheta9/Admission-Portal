import React, { useState } from "react";
import NavBarUserPages from "../NavBarUserPages/NavBarUserPages";
import InfoImage from "../../../Resources/info.png";

const ApplicationPage3 = () => {
  const [documents, setDocuments] = useState([
    {
      id: "doc1",
      label: "Proof of German language skills",
      info: "Provide a certified copy of your German language proficiency certificate.",
      alreadyUploaded: false,
    },
    {
      id: "doc2",
      label: "Description of the grading system",
      info: "Include an official description of the grading system from your previous university.",
      alreadyUploaded: false,
    },
  ]);

  const [uploadedFiles, setUploadedFiles] = useState({});

  const handleFileChange = (e, docId) => {
    setUploadedFiles({
      ...uploadedFiles,
      [docId]: e.target.files[0],
    });
  };

  const handleCheckboxChange = (e, docId) => {
    setDocuments((prevDocs) =>
      prevDocs.map((doc) =>
        doc.id === docId ? { ...doc, alreadyUploaded: e.target.checked } : doc
      )
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Uploaded Files:", uploadedFiles);
    // Submit files to backend here
  };

  return (
    <div>
      <NavBarUserPages coursePage="" navBarBackgroundColor="#8ab8cf" />
      <div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "80px",
            lineHeight: "1.9em",
            textAlign: "center",
          }}
        >
          <p>Upload the required documents as individual PDF files.</p>
          <p>
            If you have several individual files for one of the documents, these
            must first be converted into a single PDF file.
          </p>
        </div>
        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
            }}
          >
            {documents.map((doc) => (
              <div
                key={doc.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: "50%",
                  padding: "10px",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  marginBottom: "20px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                >
                  <p>{doc.label}</p>
                  <a>
                    <img src={InfoImage} width="20" height="20" alt="Info" />
                  </a>
                </div>
                <div>
                  <input
                    type="checkbox"
                    checked={doc.alreadyUploaded}
                    onChange={(e) => handleCheckboxChange(e, doc.id)}
                  ></input>
                  <label>{doc.label} has already been uploaded</label>
                </div>
                {!doc.alreadyUploaded && (
                  <div className="input-group">
                    <input
                      style={{ display: "block" }}
                      type="file"
                      className="form-control"
                      accept="application/pdf"
                      onChange={(e) => handleFileChange(e, doc.id)}
                    ></input>
                  </div>
                )}
              </div>
            ))}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <button
                type="submit"
                className="continue-btn"
                style={{
                  width: "200px",
                  backgroundColor: "#198754",
                  marginLeft: "0px",
                  marginTop: "40px",
                }}
              >
                Submit Application
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplicationPage3;
