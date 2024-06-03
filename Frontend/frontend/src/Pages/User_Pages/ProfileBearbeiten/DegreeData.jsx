import React, { useEffect } from "react";
import "./ProfileBearbeiten.css";
import { useFormContext } from "react-hook-form";
import StudyData from "./StudyData";
import UniData from "./UniData";

const DegreeData = () => {
  const { register, setValue, watch } = useFormContext();

  const gradingGerman = watch("gradingGerman");
  const gradingNumeric = watch("gradingNumeric");
  const gradingAlphaNumeric = watch("gradingAlphaNumeric");

  const handleGradeChange = (gradingSystem) => {
    // Reset all grading systems
    setValue("gradingGerman", false);
    setValue("gradingNumeric", false);
    setValue("gradingAlphaNumeric", false);

    // Set the selected grading system
    setValue(gradingSystem, true);
  };

  useEffect(() => {
    // Set default grading system to German
    setValue("gradingGerman", true);
  }, [setValue]);

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          maxWidth: "1250px",
          padding: "20px",
        }}
      >
        <UniData />
        <div style={{ padding: "20px", margin: "20px" }}>
          <p
            style={{
              fontWeight: "bold",
              marginBottom: "10px",
              fontSize: "18px",
            }}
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
              maxWidth: "1250px",
            }}
          >
            <table>
              <tbody>
                <tr className="grade-table-row">
                  <td>
                    <button
                      className="btn-grading"
                      type="button"
                      onClick={() => handleGradeChange("gradingGerman")}
                    >
                      grading system: german
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn-grading"
                      type="button"
                      onClick={() => handleGradeChange("gradingNumeric")}
                    >
                      grading system (numeric scale)
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn-grading"
                      type="button"
                      onClick={() => handleGradeChange("gradingAlphaNumeric")}
                    >
                      grading system (alphaNumeric scale)
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
            {gradingGerman && (
              <div style={{ marginTop: "15px" }}>
                <p style={{ margin: "15px" }}>
                  Please fill in the following field if the grade was awarded
                  according to the
                  <b>"german" grading system</b> with the grade 1.0 as the best
                  grade and 4.0 as the worst grade for passing:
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
            )}
            {gradingNumeric && (
              <div style={{ marginTop: "15px" }}>
                <p style={{ margin: "15px" }}>
                  Please fill in the following fields for degrees{" "}
                  <b>with a different numerical (e.g. 0-100) scale:</b>
                </p>
                <div className="form-group">
                  <label
                    style={{ fontWeight: "normal" }}
                    htmlFor="finalGradeNumeric"
                  >
                    Final Grade (GPA):
                  </label>
                  <input
                    className="input-design"
                    type="number"
                    placeholder="Final Grade (GPA)"
                    id="finalGradeNumeric"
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
              </div>
            )}
            {gradingAlphaNumeric && (
              <div style={{ marginTop: "15px" }}>
                <p style={{ margin: "15px" }}>
                  Please fill in the following fields for degrees{" "}
                  <b>with a non-numerical (e.g. A-Z) scale:</b>
                </p>
                <div className="form-group">
                  <label
                    style={{ fontWeight: "normal" }}
                    htmlFor="finalGradeAlphaNumeric"
                  >
                    Final Grade (GPA):
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    id="finalGradeAlphaNumeric"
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
              </div>
            )}
          </div>
        </div>
        <StudyData />
      </div>
    </div>
  );
};

export default React.memo(DegreeData);
