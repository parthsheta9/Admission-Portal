import React from "react";
import NavBarUserPages from "../../NavBarUserPages/NavBarUserPages";
import InfoImage from "../../../../Resources/info.png";
import "./FinTaxAcc.css";

const FTADocUpload = () => {
  return (
    <div>
      <NavBarUserPages
        coursePage="/FinTaxAcc"
        navBarBackgroundColor="#8ab8cf"
      />
      <div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "80px",
            lineHeight: "1.9em",
          }}
        >
          <p>Upload the required documents as individual PDF files. </p>
          <p>
            If you have several individual files for one of the documents, these
            must first be converted into a single PDF file
          </p>
        </div>
        <div className="FTADocUpload-contianer">
          <div className="docUpload-element">
            <p>
              <p>Proof of German language skills</p>
            </p>
            <a>
              <img src={InfoImage} width="20" height="20" />
            </a>
          </div>
          <div className="docUpload-element">
            <input type="checkbox"></input>
            <label>
              Proof of German language skills has already been uploaded
            </label>
          </div>
          <div className="input-group">
            <input
              style={{ display: "block" }}
              type="file"
              class="form-control"
            ></input>
          </div>

          <div className="docUpload-element">
            <p>
              <p>Description of the grading system</p>
            </p>
            <a>
              <img src={InfoImage} width="20" height="20" />
            </a>
          </div>
          <div className="docUpload-element">
            <input type="checkbox"></input>
            <label>
              Description of the grading system has already been uploaded
            </label>
          </div>
          <div className="input-group">
            <input
              style={{ display: "block" }}
              type="file"
              class="form-control"
            ></input>
          </div>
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
      </div>
    </div>
  );
};

export default FTADocUpload;
