import React, { useEffect } from "react";
import "./ProfileBearbeiten.css";
import { useFormContext } from "react-hook-form";
import StudyData from "./StudyData";
import UniData from "./UniData";
import { useTranslation } from "react-i18next";

const DegreeData = () => {
  const { register, setValue, watch } = useFormContext();
  const { t } = useTranslation();

  const gradeGerman = watch("gradeGerman");
  const gradeNumerical = watch("gradeNumerical");
  const gradeOther = watch("gradeOther");

  const handleGradeChange = (gradingSystem) => {
    // Reset all grading systems
    setValue("gradeGerman", false);
    setValue("gradeNumerical", false);
    setValue("gradeOther", false);

    // Set the selected grading system
    setValue(gradingSystem, true);
  };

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
                        onClick={() => handleGradeChange("gradeGerman")}
                      >
                        {t("GRADING")} : {t("GERMAN")}
                      </button>
                    </td>
                    <td>
                      <button
                        className="btn-grading"
                        type="button"
                        onClick={() => handleGradeChange("gradeNumerical")}
                      >
                        {t("GRADING")} ({t("NUMERIC")})
                      </button>
                    </td>
                    <td>
                      <button
                        className="btn-grading"
                        type="button"
                        onClick={() => handleGradeChange("gradeOther")}
                      >
                        {t("GRADING")} ({t("ALPHABRIC")})
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
              {gradeGerman && (
                <div style={{ marginTop: "15px" }}>
                  <p style={{ marginTop: "25px", marginBottom: "25px" }}>
                    <p
                      dangerouslySetInnerHTML={{ __html: t("GRADE_DESC") }}
                    ></p>
                  </p>
                  <div className="form-group">
                    <label
                      style={{ fontWeight: "normal" }}
                      htmlFor="grade_german"
                    >
                      {t("FINAL_GRADE")} :
                    </label>
                    <input
                      className="input-design"
                      type="text"
                      placeholder={t("FINAL_GRADE")}
                      id="grade_german"
                      {...register("grade_german")}
                    />
                  </div>
                </div>
              )}
              {gradeNumerical && (
                <div style={{ marginTop: "15px" }}>
                  <p style={{ marginTop: "25px", marginBottom: "25px" }}>
                    <p
                      dangerouslySetInnerHTML={{ __html: t("GRADE_DESC_NUM") }}
                    ></p>
                  </p>
                  <div className="form-group">
                    <label
                      style={{ fontWeight: "normal" }}
                      htmlFor="grade_numerical"
                    >
                      {t("FINAL_GRADE")} :
                    </label>
                    <input
                      className="input-design"
                      type="number"
                      onKeyDown={(e) => {
                        if (
                          e.key === "e" ||
                          e.key === "E" ||
                          e.key === "+" ||
                          e.key === "-"
                        ) {
                          e.preventDefault();
                        }
                      }}
                      onInput={(e) =>
                        (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
                      }
                      placeholder={t("FINAL_GRADE")}
                      id="Final Grade (GPA)"
                      {...register("grade_numerical")}
                      min="0"
                    />
                    <label htmlFor="grade_numerical_best">
                      {t("HIGH_SCORE")} :
                    </label>
                    <input
                      className="input-design"
                      type="number"
                      onKeyDown={(e) => {
                        if (
                          e.key === "e" ||
                          e.key === "E" ||
                          e.key === "+" ||
                          e.key === "-"
                        ) {
                          e.preventDefault();
                        }
                      }}
                      onInput={(e) =>
                        (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
                      }
                      id="grade_numerical_best"
                      {...register("grade_numerical_best")}
                      placeholder={t("HIGH_SCORE")}
                    />
                    <label htmlFor="grade_numerical_min">
                      {t("LOW_SCORE")} :
                    </label>
                    <input
                      className="input-design"
                      type="number"
                      onKeyDown={(e) => {
                        if (
                          e.key === "e" ||
                          e.key === "E" ||
                          e.key === "+" ||
                          e.key === "-"
                        ) {
                          e.preventDefault();
                        }
                      }}
                      onInput={(e) =>
                        (e.target.value = e.target.value.replace(/[^0-9]/g, ""))
                      }
                      id="grade_numerical_min"
                      {...register("grade_numerical_min")}
                      placeholder={t("LOW_SCORE")}
                    />
                  </div>
                </div>
              )}
              {gradeOther && (
                <div style={{ marginTop: "15px" }}>
                  <p style={{ marginTop: "25px", marginBottom: "25px" }}>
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
                      {t("FINAL_GRADE")} :
                    </label>
                    <input
                      className="input-design"
                      type="text"
                      id="grade_other"
                      placeholder={t("FINAL_GRADE")}
                      {...register("grade_other")}
                    />
                    <label htmlFor="grade_other_best">
                      {t("HIGH_SCORE")} :
                    </label>
                    <input
                      className="input-design"
                      type="text"
                      id="grade_other_best"
                      {...register("grade_other_best")}
                      placeholder={t("HIGH_SCORE")}
                    />
                    <label htmlFor="grade_other_min">{t("LOW_SCORE")} :</label>
                    <input
                      className="input-design"
                      type="text"
                      id="grade_other_min"
                      {...register("grade_other_min")}
                      placeholder={t("LOW_SCORE")}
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
