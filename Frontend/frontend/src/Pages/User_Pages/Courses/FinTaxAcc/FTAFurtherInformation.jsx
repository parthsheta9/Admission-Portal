import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const FTAFurtherInformation = () => {
  const navigate = useNavigate();
  const goBack = () => {
    navigate(-1);
  };
  const [successfulCompMaster, setSuccessfulCompMaster] = useState("");
  const [failedMaster, setFaieldMaster] = useState("");

  const successMasterChange = (e) => {
    setSuccessfulCompMaster(e.target.value);
  };
  const failedMasterChange = (e) => {
    setFaieldMaster(e.target.value);
  };
  return (
    <div className="module-container">
      <div className="component-container">
        <div>
          <p style={{ fontSize: "22px" }}>
            Double degree program with Ghent University
          </p>
          <div className="line"></div>
          <p>
            As part of the Master's program in Finance, Accounting and Taxes, it
            is possible to acquire a double degree in cooperation with the
            University of Ghent (Belgium). The double degree includes the Master
            of Science in Finance, Accounting and Taxes from the University of
            Göttingen and Master of Science in Business Economics (with a focus
            on Corporate Finance or Accounting) from the University of Ghent.
            <br />
            <br />
            Note: Students in the double-degree program spend their first year
            studying in Ghent (semester starts in September) and in the second
            year in Göttingen.
            <br />
            <br />
            Information about the program as well as the application and entry
            requirements can be found here:
            <a href="https://www.uni-goettingen.de/de/double-degree-programm-in-kooperation-mit-der-universit%C3%A4t-gent-belgien/532672.html">
              http://www.uni-goettingen.de/de/double-degree-programm-in-kooperation-mit-der-universität-gent-belgien/532672.html
            </a>
          </p>{" "}
          <div className="form-group" style={{ marginTop: "60px" }}>
            <label>
              Would you like to apply for the double degree program with Ghent
              University?
            </label>
            <select name="applyForGhentUni">
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
        </div>
        <div style={{ marginTop: "30px" }}>
          <p style={{ fontSize: "22px" }}>Further mandatory information</p>
          <div className="line"></div>
          <div className="form-group" style={{ marginTop: "20px" }}>
            <label>
              Have you already successfully completed a Master's degree program
              that is closely related to your subject?
            </label>
            <select name="successfulCompletion" onChange={successMasterChange}>
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
          {successfulCompMaster === "yes" && (
            <div className="form-group">
              <label>
                <img
                  src="http://134.76.17.234/img/arrow.png"
                  style={{ width: "20px", height: "15px" }}
                  alt="arrow"
                ></img>
                Which course at which university?
              </label>
              <input
                placeholder="closely related master degree program"
                type="text"
                style={{ minHeight: "80px" }}
              ></input>
            </div>
          )}
          <div className="form-group" style={{ marginTop: "20px" }}>
            <label>
              Have you already failed a master's degree program that is closely
              related and have lost your right to take the exam?
            </label>
            <select name="failedExam" onChange={failedMasterChange}>
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
        </div>
        {failedMaster === "yes" && (
          <div className="form-group">
            <label>
              <img
                src="http://134.76.17.234/img/arrow.png"
                style={{ width: "20px", height: "15px" }}
                alt="arrow"
              ></img>
              Which course at which university?
            </label>
            <input
              placeholder="closely related master degree program"
              type="text"
              style={{ minHeight: "80px" }}
            ></input>
          </div>
        )}
        <div style={{ marginTop: "30px" }}>
          <p style={{ fontSize: "22px" }}>Further voluntary information</p>
          <div className="line"></div>
          <div className="form-group" style={{ marginTop: "20px" }}>
            <label>
              Are you applying for other master's programs at this and/or other
              universities?
            </label>
            <select name="otherMaster">
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
        </div>
        <div style={{ marginTop: "30px" }}>
          <p style={{ fontSize: "22px" }}>Complete and truthful information</p>
          <div className="line"></div>
          <div
            style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}
          >
            <input type="radio"></input>
            <p>
              I am applying in accordance with the information provided above. I
              certify that I have provided the information in this application
              completely and truthfully. I am aware that I must show original
              documents upon request. I am aware that negligently or
              intentionally providing false information is an administrative
              offense and - if discovered after admission - will lead to the
              revocation of the admission, ie to exmatriculation.
              <br />
              <br />
              By submitting this form you confirm that you have read and accept
              our {""}
              <a href="http://134.76.17.234/Datenschutzverordnung.pdf">
                privacy policy
              </a>
              .
            </p>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "30px",
          }}
        >
          <button
            className="delete-btn"
            style={{ width: "100px", height: "50px" }}
            onClick={goBack}
          >
            Back
          </button>
          <button
            style={{ margin: "0px", width: "230px" }}
            className="continue-btn"
          >
            Submit Application Form
          </button>
        </div>
      </div>
    </div>
  );
};

export default FTAFurtherInformation;
