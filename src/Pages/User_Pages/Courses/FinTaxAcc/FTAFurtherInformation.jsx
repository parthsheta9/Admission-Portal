import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import NavBarUserPages from "../../NavBarUserPages/NavBarUserPages";
import LoadingAnimation from "../../LoadingAnimation/LoadingAnimation";
import SaveDataPopup from "../CommonComponents/SaveDataPopup";

const FTAFurtherInformation = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm();

  const navigate = useNavigate();
  const goBack = () => {
    navigate(-1);
  };
  const [successfulCompMaster, setSuccessfulCompMaster] = useState("");
  const [failedMaster, setFailedMaster] = useState("");

  const successMasterChange = (e) => {
    setSuccessfulCompMaster(e.target.value);
    clearErrors("successfulCompletion");
    if (e.target.value !== "yes") {
      clearErrors("uniCourseData1");
    }
  };

  const failedMasterChange = (e) => {
    setFailedMaster(e.target.value);
    clearErrors("failedExam");
    if (e.target.value !== "yes") {
      clearErrors("uniCourseData2");
    }
  };
  const FormValidations = (data) => {
    console.log("Form data:", data);
    let hasError = false;

    // Validate successfulCompletion
    if (data.successfulCompletion !== "yes") {
      setError("successfulCompletion", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("successfulCompletion");
    }

    // Validate failedExam
    if (data.failedExam !== "yes") {
      setError("failedExam", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("failedExam");
    }

    // Validate uniCourseData1
    if (data.successfulCompletion === "yes" && !data.uniCourseData1) {
      setError("uniCourseData1", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("uniCourseData1");
    }

    // Validate uniCourseData2
    if (data.failedExam === "yes" && !data.uniCourseData2) {
      setError("uniCourseData2", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("uniCourseData2");
    }

    // Validate privacyPolicy
    if (!data.privacyPolicy) {
      setError("privacyPolicy", {
        type: "manual",
        message: "You must agree to the statement",
      });
      hasError = true;
    } else {
      clearErrors("privacyPolicy");
    }

    console.log("Errors:", errors); // Debugging statement to show current errors
    if (!hasError) {
      console.log("Form submitted successfully:", data);
      setIsDialogOpen(true);
    }
  };

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer); // Cleanup timer
  }, []);

  return (
    <div>
      {loading ? (
        <LoadingAnimation />
      ) : (
        <div>
          <NavBarUserPages
            coursePage="/FinTaxAcc"
            navBarBackgroundColor="#8ab8cf"
          />
          <div className="module-container" style={{ marginBottom: "50px" }}>
            <div className="component-container">
              <div>
                <p style={{ fontSize: "22px" }}>
                  Double degree program with Ghent University
                </p>
                <div className="line"></div>
                <p>
                  As part of the Master's program in Finance, Accounting and
                  Taxes, it is possible to acquire a double degree in
                  cooperation with the University of Ghent (Belgium). The double
                  degree includes the Master of Science in Finance, Accounting
                  and Taxes from the University of Göttingen and Master of
                  Science in Business Economics (with a focus on Corporate
                  Finance or Accounting) from the University of Ghent.
                  <br />
                  <br />
                  Note: Students in the double-degree program spend their first
                  year studying in Ghent (semester starts in September) and in
                  the second year in Göttingen.
                  <br />
                  <br />
                  Information about the program as well as the application and
                  entry requirements can be found here:
                  <a href="https://www.uni-goettingen.de/de/double-degree-programm-in-kooperation-mit-der-universit%C3%A4t-gent-belgien/532672.html">
                    http://www.uni-goettingen.de/de/double-degree-programm-in-kooperation-mit-der-universität-gent-belgien/532672.html
                  </a>
                </p>{" "}
                <div className="form-group" style={{ marginTop: "60px" }}>
                  <label>
                    Would you like to apply for the double degree program with
                    Ghent University?
                  </label>
                  <select
                    name="applyForGhentUni"
                    {...register("applyForGhentUni")}
                  >
                    <option value="">Select</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>
              </div>
              <div style={{ marginTop: "30px" }}>
                <p style={{ fontSize: "22px" }}>
                  Further mandatory information
                </p>
                <div className="line"></div>
                <div className="form-group" style={{ marginTop: "20px" }}>
                  <label>
                    Have you already successfully completed a Master's degree
                    program that is closely related to your subject?
                  </label>
                  <select
                    name="successfulCompletion"
                    {...register("successfulCompletion")}
                    onChange={successMasterChange}
                    style={{
                      backgroundColor: errors?.successfulCompletion
                        ? "#F8E4E4"
                        : "white",
                      borderColor: errors?.successfulCompletion
                        ? "#a94442"
                        : "#696969",
                    }}
                  >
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
                      name="uniCourseData1"
                      {...register("uniCourseData1")}
                      style={{
                        minHeight: "80px",
                        minWidth: "570px",
                        backgroundColor: errors?.uniCourseData1
                          ? "#F8E4E4"
                          : "white",
                        borderColor: errors?.uniCourseData1
                          ? "#a94442"
                          : "#696969",
                      }}
                    ></input>
                  </div>
                )}
                <div className="form-group" style={{ marginTop: "20px" }}>
                  <label>
                    Have you already failed a master's degree program that is
                    closely related and have lost your right to take the exam?
                  </label>
                  <select
                    name="failedExam"
                    {...register("failedExam")}
                    onChange={failedMasterChange}
                    style={{
                      backgroundColor: errors?.failedExam ? "#F8E4E4" : "white",
                      borderColor: errors?.failedExam ? "#a94442" : "#696969",
                    }}
                  >
                    <option value="">Select</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                  {errors.failedExam && (
                    <p style={{ color: "#a94442" }}>
                      {errors.failedExam.message}
                    </p>
                  )}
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
                    name="uniCourseData2"
                    type="text"
                    {...register("uniCourseData2")}
                    style={{
                      minHeight: "80px",
                      minWidth: "570px",
                      backgroundColor: errors?.uniCourseData2
                        ? "#F8E4E4"
                        : "white",
                      borderColor: errors?.uniCourseData2
                        ? "#a94442"
                        : "#696969",
                    }}
                  ></input>
                  {errors.uniCourseData2 && (
                    <p style={{ color: "#a94442" }}>
                      {errors.uniCourseData2.message}
                    </p>
                  )}
                </div>
              )}
              <div style={{ marginTop: "30px" }}>
                <p style={{ fontSize: "22px" }}>
                  Further voluntary information
                </p>
                <div className="line"></div>
                <div className="form-group" style={{ marginTop: "20px" }}>
                  <label>
                    Are you applying for other master's programs at this and/or
                    other universities?
                  </label>
                  <select name="otherMaster" {...register("otherMaster")}>
                    <option value="">Select</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>
              </div>
              <div style={{ marginTop: "30px" }}>
                <p style={{ fontSize: "22px" }}>
                  Complete and truthful information
                </p>
                <div className="line"></div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                  }}
                >
                  <input
                    type="radio"
                    name="privacyPolicy"
                    {...register("privacyPolicy", { required: true })}
                  ></input>
                  <p
                    style={{
                      color: errors.privacyPolicy ? "#a94442" : "black",
                    }}
                  >
                    I am applying in accordance with the information provided
                    above. I certify that I have provided the information in
                    this application completely and truthfully. I am aware that
                    I must show original documents upon request. I am aware that
                    negligently or intentionally providing false information is
                    an administrative offense and - if discovered after
                    admission - will lead to the revocation of the admission, ie
                    to exmatriculation.
                    <br />
                    <br />
                    By submitting this form you confirm that you have read and
                    accept our {""}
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
                  marginTop: "50px",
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
                  type="button"
                  onClick={handleSubmit(FormValidations)}
                >
                  Submit Application Form
                </button>
              </div>
              <SaveDataPopup
                headerText="Submit application?"
                bodyText={[
                  "  In the next step, you submit your application form for the",
                  <strong key="boldText">
                    Master's degree program in the test program
                  </strong>,
                  "in the summer semester of 2024. Correction of the content is then only possible after withdrawing and re-filling the application form.",
                ]}
                isDialogOpen={isDialogOpen}
                setIsDialogOpen={setIsDialogOpen}
                buttonColor="#5CB85C"
                navPath="/FinTaxAcc/further-information/Doc_upload"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FTAFurtherInformation;
