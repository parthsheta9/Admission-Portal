import React, { useEffect } from "react";
import "./ProfileBearbeiten.css";
import { useFormContext } from "react-hook-form";
import StudyData from "./StudyData";
import UniData from "./UniData";
import { useTranslation } from "react-i18next";

const DegreeData = () => {
  const { register, setValue, watch } = useFormContext();
  const { t } = useTranslation();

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
    setValue("gradingGerman", true);
  }, [setValue]);

  return (
    <div>
      <div className="centerAll">
        <div className="profile-form">
          <div>
            <p className="sec-header">
              {t("FINAL_GRADE")} {""}
            </p>
            <br />
            <p> {t("GRADE_INSTRUCTION")}</p>
            <br />
            <div className="grade-container">
              <table>
                <tbody>
                  <tr className="grade-table-row">
                    <td>
                      <button
                        className="btn-grading"
                        type="button"
                        onClick={() => handleGradeChange("gradingGerman")}
                      >
                        {t("GRADING")} : {t("GERMAN")}
                      </button>
                    </td>
                    <td>
                      <button
                        className="btn-grading"
                        type="button"
                        onClick={() => handleGradeChange("gradingNumeric")}
                      >
                        {t("GRADING")} ({t("NUMERIC")})
                      </button>
                    </td>
                    <td>
                      <button
                        className="btn-grading"
                        type="button"
                        onClick={() => handleGradeChange("gradingAlphaNumeric")}
                      >
                        {t("GRADING")} ({t("ALPHABRIC")})
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
              {gradingGerman && (
                <div style={{ marginTop: "15px" }}>
                  <p style={{ margin: "15px" }}>
                    <p
                      dangerouslySetInnerHTML={{ __html: t("GRADE_DESC") }}
                    ></p>
                  </p>
                  <div className="form-group">
                    <label style={{ fontWeight: "normal" }} htmlFor="grade">
                      {t("FINAL_GRADE")}
                    </label>
                    <input
                      className="input-design"
                      type="text"
                      placeholder="Final Grade (GPA)"
                      id="grade"
                      {...register("grade")}
                    />
                  </div>
                </div>
              )}
              {gradingNumeric && (
                <div style={{ marginTop: "15px" }}>
                  <p style={{ margin: "15px" }}>
                    <p
                      dangerouslySetInnerHTML={{ __html: t("GRADE_DESC_NUM") }}
                    ></p>
                  </p>
                  <div className="form-group">
                    <label
                      style={{ fontWeight: "normal" }}
                      htmlFor="grade_numerical"
                    >
                      {t("FINAL_GRADE")}
                    </label>
                    <input
                      className="input-design"
                      type="number"
                      placeholder="Final Grade (GPA)"
                      id="grade_numerical"
                      {...register("grade_numerical")}
                      min="0"
                    />
                    <label htmlFor="grade_numerical_best">
                      {t("HIGH_SCORE")}
                    </label>
                    <input
                      className="input-design"
                      type="number"
                      id="grade_numerical_best"
                      {...register("grade_numerical_best")}
                      placeholder="Highest Possible Grade"
                    />
                    <label htmlFor="grade_numerical_min">
                      {t("LOW_SCORE")}
                    </label>
                    <input
                      className="input-design"
                      type="number"
                      id="grade_numerical_min"
                      {...register("grade_numerical_min")}
                      placeholder="Lowest Passing Grade"
                    />
                  </div>
                </div>
              )}
              {gradingAlphaNumeric && (
                <div style={{ marginTop: "15px" }}>
                  <p style={{ margin: "15px" }}>
                    <p
                      dangerouslySetInnerHTML={{
                        __html: t("GRADE_DESC_ALPHA"),
                      }}
                    ></p>
                  </p>
                  <div className="form-group">
                    <label
                      style={{ fontWeight: "normal" }}
                      htmlFor="grade_other"
                    >
                      {t("FINAL_GRADE")}
                    </label>
                    <input
                      className="input-design"
                      type="text"
                      id="grade_other"
                      placeholder="Final Grade (GPA)"
                      {...register("grade_other")}
                    />
                    <label htmlFor="grade_other_best">{t("HIGH_SCORE")}</label>
                    <input
                      className="input-design"
                      type="text"
                      id="grade_other_best"
                      {...register("grade_other_best")}
                      placeholder="Highest Possible Grade"
                    />
                    <label htmlFor="grade_other_min">{t("LOW_SCORE")}</label>
                    <input
                      className="input-design"
                      type="text"
                      id="grade_other_min"
                      {...register("grade_other_min")}
                      placeholder="Lowest Passing Grade"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(DegreeData);
