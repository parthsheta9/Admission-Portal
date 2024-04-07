// ProfileBearbeiten.js
import React, { useState, useEffect } from "react";
import Logo from "../../../components/Logo/Logo";
import "./ProfileBearbeiten.css";
import axios from "axios";
import { DevTool } from "@hookform/devtools";
import { useForm } from "react-hook-form";
import { useFORMContext } from "../../../contexts/ProfileBearbeitenContext";

let render_count = 0;
const ProfileBearbeiten = () => {
  render_count++;
  //
  //
  const form = useForm();
  const { register, control, handleSubmit, formState } = form;
  const { errors } = formState;
  //
  //
  //
  const address = ["", ""];
  //
  //
  //

  const { formData, handleChange } = useFORMContext();
  //
  //
  //

  const [showDegreeOther, setShowDegreeOther] = useState(false);
  const [showCollegeTypeOther, setShowCollegeTypeOther] = useState(false);
  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");
  const [loading, setLoading] = useState(true);
  const [nationality, setNationality] = useState([]);
  const [selectedChoice, setSelectedChoice] = useState("");
  const [country, setCountry] = useState("");
  const [collegeCountry, setCollegeCountry] = useState("");
  const [certificateCountry, setCertificateCountry] = useState("");

  const [selectedDetail, setSelectedDetail] = useState(
    <div className="form-group">
      <label
        style={{ fontWeight: "normal", marginTop: "5px" }}
        htmlFor="finalGrade"
      >
        Final Grade (GPA):
      </label>
      <input
        className="input-design"
        type="text"
        id="finalGrade"
        defaultValue={1}
        {...register("finalGrade")}
        placeholder="Final Grade (GPA)"
        onChange={handleChange}
      />
    </div>
  );

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const response = await fetch("API");
        const data = await response.json();
        const response_data = await fetch("API");
        const Data = await response_data.json();
        setNationality(Data);
        setOptions(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching options:", error);
        setLoading(false);
      }
    };

    fetchOptions();
  }, []);

  // Function to change the detail based on selected option
  {
    /** 
  

  const handleChoiceChange = (event) => {
    setSelectedChoice(event.target.value);
  };
  const handleCertificateCountry = (event) => {
    setCertificateCountry(event.target.value);
  };
  const handleCountryChange = (event) => {
    setCountry(event.target.value);
  };
  const handleSelectChange = (event) => {
    setSelectedOption(event.target.value);
  };
  const handelCollegeCountry = (event) => {
    setCollegeCountry(event.target.value);
  };

  const handleDegreeChange = (e) => {
    handleChange(e);
    setShowDegreeOther(e.target.value === "other");
  };

  const handleCollegeTypeChange = (e) => {
    handleChange(e);
    setShowCollegeTypeOther(e.target.value === "other");
  };*/
  }

  const handleGradeChange = (detail) => {
    setSelectedDetail(detail);
  };
  const [formError, setFormError] = useState("");
  const onSubmit = async (data) => {
    try {
      console.log(data);
      // Your form submission logic here...
      // const response = await axios.post("URL", formData);
      // console.log("Form submitted successfully:", response.data);
    } catch (error) {
      console.error("Error during form submission:", error);
    }
  };
  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <Logo />
      <div className="header-text">
        <h3 className="info-text">
          PROCESSING OF THE APPLICANT PROFILE FOR MASTER'S PROGRAMS OF THE
          FACULTY OF ECONOMIC SCIENCES OF THE GEORG-AUGUST-UNIVERSITY OF
          GÖTTINGEN
        </h3>
      </div>
      <h1>render_count:{render_count}</h1>
      <div className="form-container">
        <form
          className="profile-form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <div>
            <h2 style={{ marginBottom: "5px" }}>Application profile data</h2>
            <div className="subtle-line"></div>
            <h3
              style={{
                fontSize: "14px",
                marginBottom: "15px",
                fontWeight: "normal",
              }}
            >
              The information about your person, your degree and your university
              entrance qualification form the basic data of your application and
              will be saved for further applications. The profile data can be
              deleted on the homepage via the button "Delete profile data".
            </h3>
          </div>

          <p className="sec-header">Personal Data</p>
          <div class="subtle-line"></div>
          <div className="form-group">
            <label htmlFor="lastName">
              Last Name according to Identity card or passport:
            </label>
            <input
              className="input-design"
              type="text"
              id="lastName"
              placeholder="Meyer"
              {...register("lastname", {
                required: {},
              })}
            />

            <label htmlFor="firstName">
              First Name according to Identity card or passport:
            </label>
            <input
              className="input-design"
              type="text"
              id="firstName"
              placeholder="Dom"
              {...register("firstname", {
                required: {},
              })}
            />

            <label htmlFor="gender">Gender:</label>
            <select
              className="input-design"
              id="gender"
              placeholder="Select the Gender"
              {...register("gender", {
                required: {},
              })}
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Diverse</option>
              <option value="other">Not Specified</option>
            </select>

            <label htmlFor="dateOfBirth">Date of Birth:</label>
            <input
              className="input-design"
              type="date"
              id="dateOfBirth"
              {...register("dateOfBirth")}
            />

            <label>Country of Birth:</label>
            <select
              className="input-design"
              type="text"
              id="countryOfBirth"
              {...register("countryOfBirth")}
              placeholder="Country of Birth"
            >
              <option value="" disabled>
                Please select your Country of Birth
              </option>
              {options.map((option) => (
                <option key={option.id} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {selectedOption && <p>Selected option: {selectedOption}</p>}

            <label htmlFor="placeOfBirth">Place of Birth:</label>
            <input
              className="input-design"
              type="text"
              id="placeOfBirth"
              {...register("placeOfBirth")}
              placeholder="Place of Birth"
            />

            <label htmlFor="nationality">Nationality</label>
            <select
              className="input-design"
              type="text"
              id="nationality"
              {...register("nationality")}
              placeholder="Nationality"
            >
              <option value="" disabled>
                Please select your nationality
              </option>
              {nationality.map((option) => (
                <option key={option.id} value={option.value}>
                  {option.value}
                </option>
              ))}
            </select>
            {selectedChoice && <p>Selected {selectedChoice}</p>}

            <label htmlFor="streetAndNumber">Street and Number:</label>
            <input
              className="input-design"
              type="text"
              id="streetAndNumber"
              placeholder="Street and Number"
              {...register("streetAndNumber")}
            />

            <label htmlFor="addressAddition">Addition to Address:</label>
            <input
              className="input-design"
              type="text"
              id="addressAddition"
              placeholder="Addition to address (c/o, apartment number, etc.)"
              {...register("addressAddition")}
            />

            <label>Country</label>
            <select
              type="text"
              id="country"
              {...register("country")}
              placeholder="Country of Birth"
            >
              <option value="" disabled>
                Please select your Country
              </option>
              {options.map((option) => (
                <option key={option.id} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {country && <p>country: {country}</p>}

            <label htmlFor="postalCode">Postal Code:</label>
            <input
              className="input-design"
              type="text"
              id="postalCode"
              placeholder="Postal code"
              {...register("postalCode")}
            />

            <label htmlFor="city">City:</label>
            <input
              className="input-design"
              type="text"
              id="city"
              {...register("city")}
              placeholder="City"
            />

            <label htmlFor="phoneNumber">Telephone / Mobile Number:</label>
            <input
              className="input-design"
              type="tel"
              id="phoneNumber"
              placeholder="Telephone / mobile number"
              {...register("phoneNumber")}
            />
          </div>
          {/**
           *
           *
           *
           *
           *
           *
           */}
          <p className="sec-header">Degree with which you are applying</p>
          <div class="subtle-line"></div>
          <div className="form-group" style={{ margin: "0px" }}>
            <label htmlFor="degreeType">Type of degree (e.g. bachelor)</label>
            <select id="degreeType" {...register("degreeType")}>
              <option value="previousBachelor">
                Previous selection: Bachelor
              </option>
              <option value="bachelor">Bachelor</option>
              <option value="other">Other</option>
            </select>
          </div>
          {showDegreeOther && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.5fr 1.95fr",
                margin: "0px",
              }}
            >
              <label htmlFor="degreeType" style={{ fontWeight: "normal" }}>
                Which?
              </label>
              <input
                type="text"
                id="degreeOther"
                {...register("degreeOther")}
                placeholder="If other, which?"
              />
            </div>
          )}
          <div className="form-group">
            <label htmlFor="degreeProgramName">
              Name of the degree program:
            </label>
            <input
              className="input-design"
              type="text"
              id="degreeProgramName"
              {...register("degreeProgramName")}
              placeholder="Name of Degree Program"
            />

            <label htmlFor="collegeName">
              Name of the College or University:
            </label>
            <input
              className="input-design"
              type="text"
              id="collegeName"
              {...register("collegeName")}
              placeholder="Name of College or University"
            />

            <label htmlFor="collegePlace">
              Place of the College or University:
            </label>
            <input
              className="input-design"
              type="text"
              id="collegePlace"
              {...register("collegePlace")}
              placeholder="Place of the College or University"
              value={formData.collegePlace}
            />

            <label htmlFor="collegeType">
              Type of the College or University:
            </label>
            <select
              className="input-design"
              id="collegeType"
              {...register("collegeType")}
            >
              <option value="previousUniversity">
                Previous selection: Wissenschaftliche Hochschule (Universität /
                Technische Hochschule)
              </option>
              <option value="universityTechnical">
                University / Technical College
              </option>
              <option value="universityAppliedScience">
                University of Applied Science
              </option>
              <option value="other">Other</option>
            </select>
            {showCollegeTypeOther && (
              <input
                className="input-design"
                type="text"
                id="collegeTypeOther"
                {...register("collegeTypeOther")}
                placeholder="Specify College Type"
              />
            )}

            <label htmlFor="CountryOftheUniversity">
              Country of the college or university:
            </label>
            <select
              type="text"
              id="collegeCountry"
              name="collegeCountry"
              placeholder="collegeCountry"
              {...register("collegeCountry")}
            >
              <option value="" disabled>
                Please select the Country
              </option>
              {options.map((option) => (
                <option key={option.id} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {collegeCountry && (
              <p>country of the college or university: {collegeCountry}</p>
            )}
          </div>
          {/**
           *
           *
           *
           *
           *
           *
           */}
          <p style={{ fontWeight: "bold" }}>Final grade:</p>
          <p>
            (In case the study program has not been finished yet, please fill in
            the interim GPA)
          </p>
          <div
            className="grade-container"
            style={{
              border: "0.5px solid",
              borderColor: "#eeeeee",
              padding: "15px",
              backgroundColor: "#eeeeee",
            }}
          >
            <table>
              <tbody>
                <tr>
                  {/* Option buttons */}
                  <td>
                    <button
                      style={{ color: "#337AB7" }}
                      onClick={() =>
                        handleGradeChange(
                          <div className="form-group">
                            <label
                              style={{ fontWeight: "normal", marginTop: "5px" }}
                              htmlFor="finalGrade"
                            >
                              Final Grade (GPA):
                            </label>
                            <input
                              className="input-design"
                              type="text"
                              id="finalGrade"
                              placeholder="Final Grade (GPA)"
                              {...register("finalGrade")}
                            />
                          </div>
                        )
                      }
                    >
                      grading system: german
                    </button>
                  </td>
                  <td>
                    <button
                      style={{ color: "#337AB7" }}
                      onClick={() =>
                        handleGradeChange(
                          <div>
                            <p style={{ marginTop: "5px" }}>
                              Please fill in the following fields for degrees{" "}
                              <b>
                                with a different numerical (e.g. 0-100) scale:
                              </b>
                            </p>
                            <br />
                            <div className="form-group">
                              <label
                                style={{ fontWeight: "normal" }}
                                htmlFor="finalGrade"
                              >
                                Final Grade (GPA):
                              </label>
                              <input
                                className="input-design"
                                type="number"
                                id="finalGrade"
                                {...register("finalGrade")}
                                placeholder="Final Grade (GPA)"
                                min="0"
                              />
                              <label htmlFor="highestPossibleGrade">
                                Highest Possible Grade:
                              </label>
                              <input
                                className="input-design"
                                type="number"
                                id="highestPossibleGrade"
                                {...register("highestPossibleGrade")}
                                placeholder="Highest Possible Grade"
                              />

                              <label htmlFor="lowestPassingGrade">
                                Lowest Passing Grade:
                              </label>
                              <input
                                className="input-design"
                                type="number"
                                id="lowestPassingGrade"
                                {...register("lowestPossibleGrade")}
                                placeholder="Lowest Passing Grade"
                              />
                            </div>
                          </div>
                        )
                      }
                    >
                      grading system (numeric scale)
                    </button>
                  </td>
                  <td>
                    <button
                      style={{ color: "#337AB7" }}
                      onClick={() =>
                        handleGradeChange(
                          <div>
                            <p style={{ marginTop: "5px" }}>
                              Please fill in the following fields for degrees{" "}
                              <b>with a non-numerical (e.g. A-Z) scale:</b>
                            </p>
                            <br />
                            <div className="form-group">
                              <label
                                style={{ fontWeight: "normal" }}
                                htmlFor="finalGrade"
                              >
                                Final Grade (GPA):
                              </label>
                              <input
                                className="input-design"
                                type="text"
                                id="finalGrade"
                                {...register("finalGrade")}
                                placeholder="Final Grade (GPA)"
                              />
                              <label htmlFor="highestPossibleGrade">
                                Highest Possible Grade:
                              </label>
                              <input
                                className="input-design"
                                type="text"
                                id="highestPossibleGrade"
                                {...register("highestPossibleGrade")}
                                placeholder="Highest Possible Grade"
                              />

                              <label htmlFor="lowestPassingGrade">
                                Lowest Passing Grade:
                              </label>
                              <input
                                className="input-design"
                                type="text"
                                id="lowestPassingGrade"
                                {...register("lowestPassingGrade")}
                                placeholder="Lowest Passing Grade"
                              />
                            </div>
                          </div>
                        )
                      }
                    >
                      grading system (alphabetic scale)
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
            {/* Display the selected option's details */}
            <p>{selectedDetail}</p>
          </div>

          {/**  <p style={{ fontWeight: "bold" }}>Final grade:</p>
          <p>
            (In case the study program has not been finished yet, please fill in
            the interim GPA)
          </p>
          <label style={{ fontWeight: "normal" }} htmlFor="gradingSystem">
            Grading System:
          </label>
          <select
            className="input-design"
            id="gradingSystem"
            name="gradingSystem"
            value={formData.gradingSystem}
            onChange={handleChange}
          >
            <option value="German">German</option>
            <option value="Numerical">Numerical Scale</option>
            <option value="Alphabetic">Alphabetic Scale</option>
          </select>

          <label style={{ fontWeight: "normal" }} htmlFor="finalGrade">
            Final Grade (GPA):
          </label>
          <input
            className="input-design"
            type="text"
            id="finalGrade"
            name="finalGrade"
            placeholder="Final Grade (GPA)"
            value={formData.finalGrade}
            onChange={handleChange}
          />

          {formData.gradingSystem !== "German" && (
            <>
              <label htmlFor="highestPossibleGrade">
                Highest Possible Grade:
              </label>
              <input
                className="input-design"
                type="text"
                id="highestPossibleGrade"
                name="highestPossibleGrade"
                placeholder="Highest Possible Grade"
                value={formData.highestPossibleGrade}
                onChange={handleChange}
              />

              <label htmlFor="lowestPassingGrade">Lowest Passing Grade:</label>
              <input
                className="input-design"
                type="text"
                id="lowestPassingGrade"
                name="lowestPassingGrade"
                placeholder="Lowest Passing Grade"
                value={formData.lowestPassingGrade}
                onChange={handleChange}
              />
            </>
          )} */}
          {/**
           *
           *
           *
           *
           *
           *
           */}
          <p style={{ fontWeight: "bold" }}>Progress of study</p>
          <div className="credit-group">
            <label htmlFor="degreeCompleted">
              Have you achieved all credits necessary for the final degree and
              do you have a university degree certificate?
            </label>
            <select
              className="input-design"
              id="degreeCompleted"
              {...register("degreeCompleted")}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>

            <label htmlFor="creditsAccomplished">
              <img
                src="http://134.76.17.234/img/arrow.png"
                style={{ width: "20px", height: "15px" }}
                alt="arrow"
              ></img>
              How many credits have you already accomplished (please notice that
              an amount of 150 credits has to be achieved for application)?
            </label>
            <input
              className="input-design"
              type="number"
              id="creditsAccomplished"
              {...register("creditsAccomplished")}
              placeholder="Number of Credits"
            />

            <label htmlFor="degreeCertificate">
              <img
                src="http://134.76.17.234/img/arrow.png"
                style={{ width: "20px", height: "15px" }}
                alt="arrow"
              ></img>
              Do you have a university degree certificate?
            </label>
            <select
              className="input-design"
              id="degreeCertificate"
              {...register("degreeCertificate")}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>

            <label htmlFor="otherDegrees">
              Do you have other degrees achieved yet?
            </label>
            <select
              className="input-design"
              id="otherDegrees"
              {...register("otherDegrees")}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
          {/**
           *
           *
           *
           *
           *
           *
           */}
          <p className="sec-header">Secondary School Certificate</p>
          <div class="subtle-line"></div>
          <div className="form-group">
            <label htmlFor="certificateCountry">
              In which country did you acquire your certificate?
            </label>

            <select
              type="text"
              id="certificateCountry"
              {...register("certificateCountry")}
              placeholder="Country"
            >
              <option value="" disabled>
                Please select the Country
              </option>
              {options.map((option) => (
                <option key={option.id} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {certificateCountry && (
              <p>
                In which country did you acquire your certificate? :
                {certificateCountry}
              </p>
            )}

            <label htmlFor="certificateType">Type of Certificate:</label>
            <input
              className="input-design"
              type="text"
              id="certificateType"
              {...register("certificateType")}
              placeholder="Type of Certificate"
            />

            <label htmlFor="awardDate">Date of Award:</label>
            <input
              className="input-design"
              type="date"
              id="awardDate"
              {...register("awardDate")}
            />

            <label htmlFor="schoolName">Name of the School:</label>
            <input
              className="input-design"
              type="text"
              id="schoolName"
              {...register("schoolName")}
              placeholder="Name of the School"
            />

            <label htmlFor="placeOfAcquisition">Place of Acquisition:</label>
            <input
              className="input-design"
              type="text"
              id="placeOfAcquisition"
              {...register("placeOfAcquisition")}
              placeholder="Place of Acquisition"
            />

            <label htmlFor="educationDuration">
              Duration of Education (in years):
            </label>
            <input
              className="input-design"
              type="number"
              id="educationDuration"
              {...register("educationDuration")}
              placeholder="Duration in Years"
            />
          </div>
          <button className="submit-btn" type="submit">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileBearbeiten;
