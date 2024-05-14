import React, { useState } from "react";
import "./ProfileBearbeiten.css";
import { useFormContext } from "react-hook-form";
import StudyData from "./StudyData";
import UniData from "./UniData";

const DegreeData = () => {
  const { register } = useFormContext();

  const [selectedDetail, setSelectedDetail] = useState(
    <div>
      <p style={{ margin: "15px" }}>
        Please fill in the following field if the grade was awarded according to
        the
        <b>"german" grading system</b> with the grade 1.0 as the best grade and
        4.0 as the worst grade for passing:
      </p>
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
    </div>
  );

  const handleGradeChange = (detail) => {
    setSelectedDetail(detail);
  };

  const GradeData = () => {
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
            height: "auto",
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
                        <div>
                          <p style={{ margin: "15px" }}>
                            Please fill in the following field if the grade was
                            awarded according to the
                            <b>"german" grading system</b> with the grade 1.0 as
                            the best grade and 4.0 as the worst grade for
                            passing:
                          </p>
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
                          </div>
                        </div>,
                        "german"
                      )
                    }
                    {...register("gradingGerman")}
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
                          <p style={{ margin: "15px" }}>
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
                              {...register("finalGradeNumeric")}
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
                    {...register("gradingNumeric")}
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
                          <p style={{ margin: "15px" }}>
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
                              {...register("finalGradeAlphaNumeric")}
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
                    {...register("gradingAlphaNumeric")}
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
