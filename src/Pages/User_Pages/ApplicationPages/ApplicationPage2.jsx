// ApplicationPage2.js
import React, { useState, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import NavBarUserPages from "../NavBarUserPages/NavBarUserPages";
import LoadingAnimation from "../LoadingAnimation/LoadingAnimation";
import SaveDataPopup from "../Courses/CommonComponents/SaveDataPopup";
import HeaderPage from "../Courses/CommonComponents/HeaderPage";
import { useNavigate } from "react-router-dom";

const ApplicationPage2 = () => {
  const [backendData, setBackendData] = useState({
    programInfo: {
      title: "Double degree program",
      description: `
        As part of the Master's program, it is possible to acquire a double degree in cooperation with partner universities. The double degree includes the Master of Science from the University of Göttingen and a corresponding degree from the partner university.

        Note: Students in the double-degree program spend part of their studies at the partner university.

        Information about the program as well as the application and entry requirements can be found here:
      `,
      link: {
        url: "http://www.uni-goettingen.de/en/double-degree-programs/123456.html",
        text: "Double Degree Programs Information",
      },
    },
    labels: {
      applyForDoubleDegree:
        "Would you like to apply for the double degree program?",
      successfulCompletion:
        "Have you already successfully completed a Master's degree program that is closely related to your subject?",
      failedExam:
        "Have you already failed a master's degree program that is closely related and have lost your right to take the exam?",
      otherMaster:
        "Are you applying for other master's programs at this and/or other universities?",
    },
    userData: {
      applyForDoubleDegree: "no",
      successfulCompletion: "no",
      failedExam: "no",
      otherMaster: "no",
      privacyPolicy: false,
      uniCourseData1: "",
      uniCourseData2: "",
    },
  });

  const [isDialogOpen, setIsDialogOpen] = useState(false); // Controls SaveDataPopup visibility
  const [loading, setLoading] = useState(true);
  const [otherMaster, setOtherMaster] = useState(""); // Track the "otherMaster" field

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
    setValue,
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
  const otherMasterChange = (e) => {
    setOtherMaster(e.target.value);
    clearErrors("otherMasterInput");
  };

  const FormValidations = (data) => {
    let hasError = false;

    if (data.successfulCompletion === "") {
      setError("successfulCompletion", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("successfulCompletion");
    }

    if (data.failedExam === "") {
      setError("failedExam", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("failedExam");
    }

    if (data.successfulCompletion === "yes" && !data.uniCourseData1) {
      setError("uniCourseData1", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("uniCourseData1");
    }

    if (data.failedExam === "yes" && !data.uniCourseData2) {
      setError("uniCourseData2", {
        type: "manual",
        message: "This field is required",
      });
      hasError = true;
    } else {
      clearErrors("uniCourseData2");
    }

    if (!data.privacyPolicy) {
      setError("privacyPolicy", {
        type: "manual",
        message: "You must agree to the statement",
      });
      hasError = true;
    } else {
      clearErrors("privacyPolicy");
    }

    if (!hasError) {
      setIsDialogOpen(true); // Open the SaveDataPopup
    }
  };

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      if (backendData.userData) {
        Object.keys(backendData.userData).forEach((key) => {
          setValue(key, backendData.userData[key]);
        });
        setSuccessfulCompMaster(backendData.userData.successfulCompletion);
        setFailedMaster(backendData.userData.failedExam);
      }
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [backendData.userData, setValue]);

  const handlePopupContinue = () => {
    setIsDialogOpen(false); // Close the SaveDataPopup
    navigate("/applicationPage3"); // Navigate to the next page
  };

  return (
    <div>
      {loading ? (
        <LoadingAnimation />
      ) : (
        <div>
          <NavBarUserPages coursePage="" navBarBackgroundColor="#8ab8cf" />
          <HeaderPage headerText="ONLINE APPLICATION FORM FOR THE MASTER'S PROGRAM IN FINANCE, ACCOUNTING, AND TAXES" />
          <div
            className="module-container"
            style={{ marginBottom: "50px", marginTop: "50px" }}
          >
            <div className="component-container">
              <form
                onSubmit={handleSubmit(FormValidations)}
                style={{ marginBottom: "120px" }}
              >
                <div>
                  <p style={{ fontSize: "40px" }}>
                    {backendData.programInfo.title}
                  </p>
                  <div className="line"></div>
                  <p style={{ marginTop: "25px" }}>
                    {backendData.programInfo.description}
                    <a href={backendData.programInfo.link.url}>
                      {backendData.programInfo.link.text}
                    </a>
                  </p>
                  <div className="form-group" style={{ marginTop: "60px" }}>
                    <label>{backendData.labels.applyForDoubleDegree}</label>
                    <select
                      name="applyForDoubleDegree"
                      {...register("applyForDoubleDegree")}
                      style={{ borderColor: "#696969" }}
                    >
                      <option value="">Select</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </div>
                </div>
                <div style={{ marginTop: "30px" }}>
                  <p style={{ fontSize: "40px", marginTop: "25px" }}>
                    Further mandatory information
                  </p>
                  <div className="line"></div>
                  <div className="form-group" style={{ marginTop: "20px" }}>
                    <label>{backendData.labels.successfulCompletion}</label>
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
                    {errors.successfulCompletion && (
                      <p style={{ color: "#a94442" }}>
                        {errors.successfulCompletion.message}
                      </p>
                    )}
                  </div>
                  {successfulCompMaster === "yes" && (
                    <div className="form-group">
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "20px",
                        }}
                      >
                        <img
                          src="http://134.76.17.234/img/arrow.png"
                          style={{
                            width: "20px",
                            height: "15px",
                            marginTop: "17px",
                          }}
                          alt="arrow"
                        ></img>
                        <label>Which course at which university?</label>
                      </div>

                      <input
                        placeholder="Closely related master degree program"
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
                      {errors.uniCourseData1 && (
                        <p style={{ color: "#a94442" }}>
                          {errors.uniCourseData1.message}
                        </p>
                      )}
                    </div>
                  )}
                  <div className="form-group" style={{ marginTop: "20px" }}>
                    <label>{backendData.labels.failedExam}</label>
                    <select
                      name="failedExam"
                      {...register("failedExam")}
                      onChange={failedMasterChange}
                      style={{
                        backgroundColor: errors?.failedExam
                          ? "#F8E4E4"
                          : "white",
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
                  {failedMaster === "yes" && (
                    <div className="form-group">
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "20px",
                        }}
                      >
                        <img
                          src="http://134.76.17.234/img/arrow.png"
                          style={{
                            width: "20px",
                            height: "15px",
                            marginTop: "17px",
                          }}
                          alt="arrow"
                        ></img>
                        <label>Which course at which university?</label>
                      </div>

                      <input
                        placeholder="Closely related master degree program"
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
                </div>

                <div style={{ marginTop: "30px" }}>
                  <p style={{ fontSize: "40px", marginTop: "25px" }}>
                    Further voluntary information
                  </p>
                  <div className="line"></div>

                  <div className="form-group" style={{ marginTop: "20px" }}>
                    <label>{backendData.labels.otherMaster}</label>
                    <select
                      name="otherMaster"
                      {...register("otherMaster")}
                      onChange={otherMasterChange}
                      style={{ borderColor: "#696969" }}
                    >
                      <option value="">Select</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </div>
                  {otherMaster === "yes" && (
                    <div className="form-group">
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "row",
                          gap: "20px",
                        }}
                      >
                        <img
                          src="http://134.76.17.234/img/arrow.png"
                          style={{
                            width: "20px",
                            height: "15px",
                            marginTop: "17px",
                          }}
                          alt="arrow"
                        ></img>
                        <label>
                          Which other study programs are you applying for (name
                          of program, name of university or college)?
                        </label>
                      </div>
                      <input
                        type="text"
                        name="otherMasterInput"
                        {...register("otherMasterInput")}
                        placeholder="Enter program and university details"
                        style={{
                          minHeight: "110px",
                          minWidth: "570px",
                          borderColor: "#696969",
                        }}
                      />
                    </div>
                  )}
                </div>
                <div style={{ marginTop: "30px" }}>
                  <p style={{ fontSize: "40px" }}>
                    Complete and truthful information
                  </p>
                  <div className="line"></div>
                  <div
                    style={{
                      display: "flex",
                      gap: "20px",
                      marginTop: "25px",
                    }}
                  >
                    <input
                      type="checkbox"
                      name="privacyPolicy"
                      {...register("privacyPolicy", { required: true })}
                      style={{
                        minWidth: "20px",
                        height: "30px",
                      }}
                    ></input>
                    <div>
                      <p
                        style={{
                          color: errors.privacyPolicy ? "#a94442" : "black",
                          textAlign: "justify",
                        }}
                      >
                        I am applying in accordance with the information
                        provided above. I certify that I have provided the
                        information in this application completely and
                        truthfully. I am aware that I must show original
                        documents upon request. I am aware that negligently or
                        intentionally providing false information is an
                        administrative offense and - if discovered after
                        admission - will lead to the revocation of the
                        admission, i.e., to exmatriculation.
                      </p>
                      <p
                        style={{
                          marginTop: "20px",
                        }}
                      >
                        By submitting this form, you confirm that you have read
                        and accept our {""}
                        <a
                          style={{ color: "#337AB7" }}
                          href="http://134.76.17.234/Datenschutzverordnung.pdf"
                          target="_blank"
                        >
                          privacy policy
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                  {errors.privacyPolicy && (
                    <p style={{ color: "#a94442" }}>
                      {errors.privacyPolicy.message}
                    </p>
                  )}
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
                    style={{
                      width: "100px",
                      height: "50px",
                      borderRadius: "5px",
                    }}
                    onClick={goBack}
                    type="button"
                  >
                    Back
                  </button>
                  <button
                    style={{ margin: "0px", width: "270px" }}
                    className="continue-btn"
                    type="submit"
                  >
                    Submit Application Form
                  </button>
                </div>
              </form>

              <SaveDataPopup
                headerText="Submit application?"
                bodyText={[
                  "In the next step, you submit your application form for the ",
                  <strong key="boldText">
                    Master's degree program in the test program
                  </strong>,
                  " in the summer semester of 2024. Correction of the content is then only possible after withdrawing and re-filling the application form.",
                ]}
                isDialogOpen={isDialogOpen}
                setIsDialogOpen={setIsDialogOpen}
                buttonColor="#5CB85C"
                navPath="/course/page3"
                onConfirm={handlePopupContinue}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationPage2;
