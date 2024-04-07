import React, { useState } from "react";
import "./ProfileBearbeiten.css";
import { useFormContext } from "react-hook-form";

const StudyData = () => {
  const { register } = useFormContext();
  return (
    <div>
      <p style={{ fontWeight: "bold", marginBottom: "10px", fontSize: "18px" }}>
        Progress of study
      </p>
      <div className="credit-group">
        <label htmlFor="degreeCompleted" style={{ fontSize: "18px" }}>
          Have you achieved all credits necessary for the final degree and do
          you have a university degree certificate?
        </label>
        <select id="degreeCompleted" {...register("degreeCompleted")}>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        <label htmlFor="creditsAccomplished" style={{ fontSize: "18px" }}>
          <img
            src="http://134.76.17.234/img/arrow.png"
            style={{ width: "20px", height: "15px" }}
            alt="arrow"
          ></img>
          How many credits have you already accomplished (please notice that an
          amount of 150 credits has to be achieved for application)?
        </label>
        <input
          type="number"
          id="creditsAccomplished"
          {...register("creditsAccomplished")}
          placeholder="Number of Credits"
          style={{
            width: "272px",
            maxHeight: "35px",
          }}
        />

        <label htmlFor="degreeCertificate" style={{ fontSize: "18px" }}>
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

        <label htmlFor="otherDegrees" style={{ fontSize: "18px" }}>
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
    </div>
  );
};

const UniData = () => {
  const { register } = useFormContext();
  const options = ["Munich", "Berlin"];
  const [collegeCountry, setCollegeCountry] = useState("");
  const [showDegreeOther, setShowDegreeOther] = useState(false);
  const [showCollegeTypeOther, setShowCollegeTypeOther] = useState(false);

  return (
    <div>
      <p style={{ marginBottom: "10px" }} className="sec-header">
        Degree with which you are applying
      </p>
      <div class="subtle-line"></div>
      <div className="form-group" style={{ marginBottom: "10px" }}>
        <label htmlFor="degreeType">Type of degree (e.g. bachelor)</label>
        <select className="input" id="degreeType" {...register("degreeType")}>
          <option value="previousBachelor">Previous selection: Bachelor</option>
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
        <label htmlFor="degreeProgramName">Name of the degree program:</label>
        <input
          className="input-design"
          type="text"
          id="degreeProgramName"
          {...register("degreeProgramName")}
          placeholder="Name of Degree Program"
        />

        <label htmlFor="collegeName">Name of the College or University:</label>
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
        />

        <label htmlFor="collegeType">Type of the College or University:</label>
        <select className="input" id="collegeType" {...register("collegeType")}>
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
          className="input"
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
    </div>
  );
};

const DegreeData = () => {
  const { register } = useFormContext();
  const [formData, setFormData] = useState();
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [selectedDetail, setSelectedDetail] = useState(
    <div className="form-group">
      <label style={{ fontWeight: "normal" }} htmlFor="finalGrade">
        Final Grade (GPA):
      </label>
      <input
        className="input-design"
        type="text"
        placeholder="Final Grade (GPA)"
        id="finalGrade"
        {...register("finalGrade")}
      />
    </div>
  );

  const handleGradeChange = (detail) => {
    setSelectedDetail(detail);
  };

  const GradeData = () => {
    const {
      register,
      formState: { errors },
    } = useFormContext();

    const finalGradePlaceholder = errors.gradingSystem
      ? errors.finalGrade.message
      : "Final Grade (GPA)";
    return (
      <div>
        <p
          style={{ fontWeight: "bold", marginBottom: "10px", fontSize: "18px" }}
        >
          Final grade:
        </p>
        <p style={{ marginBottom: "10px", fontSize: "18px" }}>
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
              <tr className="grade-table-row">
                <td>
                  <button
                    className="btn-grading"
                    onClick={() =>
                      handleGradeChange(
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
                            placeholder="Final Grade (GPA)"
                            id="finalGrade"
                            {...register("finalGrade")}
                          />
                        </div>,
                        "german"
                      )
                    }
                  >
                    grading system: german
                  </button>
                </td>
                <td>
                  <button
                    className="btn-grading"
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
                              placeholder="Final Grade (GPA)"
                              id="finalGrade"
                              {...register("finalGrade")}
                              min="0"
                            />
                            <label htmlFor="highestPossibleGrade">
                              Highest Possible Grade:
                            </label>
                            <input
                              className="input-design"
                              type="number"
                              id="highestPossibleGradeNumeric"
                              {...register("highestPossibleGradeNumeric")}
                              placeholder="Highest Possible Grade"
                            />

                            <label htmlFor="lowestPassingGrade">
                              Lowest Passing Grade:
                            </label>
                            <input
                              className="input-design"
                              type="number"
                              id="lowestPassingGradeNumeric"
                              {...register("lowestPossibleGradeNumeric")}
                              placeholder="Lowest Passing Grade"
                            />
                          </div>
                        </div>,
                        "numeric"
                      )
                    }
                  >
                    grading system (numeric scale)
                  </button>
                </td>
                <td>
                  <button
                    className="btn-grading"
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
                              placeholder="Final Grade (GPA)"
                              {...register("finalGrade")}
                            />
                            <label htmlFor="highestPossibleGrade">
                              Highest Possible Grade:
                            </label>
                            <input
                              className="input-design"
                              type="text"
                              id="highestPossibleGradeAN"
                              {...register("highestPossibleGradeAN")}
                              placeholder="Highest Possible Grade"
                            />

                            <label htmlFor="lowestPassingGrade">
                              Lowest Passing Grade:
                            </label>
                            <input
                              className="input-design"
                              type="text"
                              id="lowestPassingGradeAN"
                              {...register("lowestPassingGradeAN")}
                              placeholder="Lowest Passing Grade"
                            />
                          </div>
                        </div>,
                        "alphaNumeric"
                      )
                    }
                  >
                    grading system (alphaNumeric scale)
                  </button>
                </td>
              </tr>
            </tbody>
          </table>

          <p>{selectedDetail}</p>
        </div>
      </div>
    );
  };

  return (
    <div>
      <form className="profile-form">
        <UniData />
        <GradeData />
        <StudyData />
      </form>
    </div>
  );
};

export default React.memo(DegreeData);

{
  /**  <p style={{ fontWeight: "bold" }}>Final grade:</p>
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
          )} */
}
