import React, { useEffect } from "react";
import "./ProfileBearbeiten.css";
import { useFormContext, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";

const DegreeData = ({ index, isReadOnly }) => {
  const { register, setValue, control, methods } = useFormContext();
  const { t } = useTranslation();
  const studyDegree = useWatch({ name: `study_degrees.${index}`, control });

  // Extracting grading fields
  const gradeGerman = studyDegree?.gradeGerman;
  const gradeNumerical = studyDegree?.gradeNumerical;
  const gradeOther = studyDegree?.gradeOther;

  const gradingSelected = !!(gradeGerman || gradeNumerical || gradeOther);

  const hasGradeGerman = !!studyDegree?.grade_german;
  const hasGradeNumerical =
    !!studyDegree?.grade_numerical ||
    !!studyDegree?.grade_numerical_best ||
    !!studyDegree?.grade_numerical_min;
  const hasGradeOther =
    !!studyDegree?.grade_other ||
    !!studyDegree?.grade_other_best ||
    !!studyDegree?.grade_other_min;

  useEffect(() => {
    if (gradingSelected) return;
    if (!hasGradeGerman && !hasGradeNumerical && !hasGradeOther) {
      // No data present, default to gradeGerman
      setValue(`study_degrees.${index}.gradeGerman`, true);
      setValue(`study_degrees.${index}.gradeNumerical`, false);
      setValue(`study_degrees.${index}.gradeOther`, false);
    } else if (hasGradeGerman) {
      // If German grade exists, select gradeGerman
      setValue(`study_degrees.${index}.gradeGerman`, true);
      setValue(`study_degrees.${index}.gradeNumerical`, false);
      setValue(`study_degrees.${index}.gradeOther`, false);
    } else if (hasGradeNumerical) {
      // If Numerical grade exists, select gradeNumerical
      setValue(`study_degrees.${index}.gradeGerman`, false);
      setValue(`study_degrees.${index}.gradeNumerical`, true);
      setValue(`study_degrees.${index}.gradeOther`, false);
    } else if (hasGradeOther) {
      // If Other grade exists, select gradeOther
      setValue(`study_degrees.${index}.gradeGerman`, false);
      setValue(`study_degrees.${index}.gradeNumerical`, false);
      setValue(`study_degrees.${index}.gradeOther`, true);
    }
  }, [gradingSelected, hasGradeGerman, hasGradeNumerical, hasGradeOther, index, setValue]);

  const handleGradeChange = (gradingSystem) => {
    setValue(`study_degrees.${index}.gradeGerman`, false);
    setValue(`study_degrees.${index}.gradeNumerical`, false);
    setValue(`study_degrees.${index}.gradeOther`, false);
    setValue(`study_degrees.${index}.${gradingSystem}`, true);
  };

  const sanitizeNumericalGradeValue = (value) => {
    const normalized = String(value ?? "")
      .replace(/,/g, ".")
      .replace(/[^0-9.]/g, "");

    const [intPart, ...decParts] = normalized.split(".");
    if (decParts.length === 0) return intPart;
    return `${intPart}.${decParts.join("")}`;
  };

  return (
    <div>
      <div className="centerAll">
        <div className="profile-form">
          <p className="sec-header">
            {t("FINAL_GRADE")} {""}
          </p>

          <p> {t("GRADE_INSTRUCTION")}</p>

          <div className="grade-container">
            <table>
              <tbody>
                <tr className="grade-table-row">
                  <td>
                    <button
                      className={`btn-grading ${gradeGerman ? "btn-grading--active" : ""}`}
                      type="button"
                      onClick={() => handleGradeChange("gradeGerman")}
                    >
                      {t("GRADING")} ({t("GERMAN")})
                    </button>
                  </td>
                  <td>
                    <button
                      className={`btn-grading ${gradeNumerical ? "btn-grading--active" : ""}`}
                      type="button"
                      onClick={() => handleGradeChange("gradeNumerical")}
                    >
                      {t("GRADING")} ({t("NUMERIC")})
                    </button>
                  </td>
                  <td>
                    <button
                      className={`btn-grading ${gradeOther ? "btn-grading--active" : ""}`}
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
                <div style={{ marginTop: "25px", marginBottom: "25px" }}>
                  <p dangerouslySetInnerHTML={{ __html: t("GRADE_DESC") }}></p>
                </div>
                <div className="form-group">
                  <label
                    style={{ fontWeight: "normal" }}
                    htmlFor={`study_degrees.${index}.grade_german`}
                  >
                    {t("FINAL_GRADE")} :{" "}
                    <span style={{ color: "red", fontSize: "25px" }}>*</span>
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    readOnly={isReadOnly}
                    placeholder={t("FINAL_GRADE")}
                    id={`study_degrees.${index}.grade_german`}
                    {...register(`study_degrees.${index}.grade_german`)}
                    onChange={(e) => {
                      let formattedValue = e.target.value.replace(".", ",");
                      setValue(
                        `study_degrees.${index}.grade_german`,
                        formattedValue
                      );
                    }}
                  />
                </div>
              </div>
            )}
            {gradeNumerical && (
              <div style={{ marginTop: "15px" }}>
                <div style={{ marginTop: "25px", marginBottom: "25px" }}>
                  <p
                    dangerouslySetInnerHTML={{ __html: t("GRADE_DESC_NUM") }}
                  ></p>
                </div>
                <div className="form-group">
                  <label
                    style={{ fontWeight: "normal" }}
                    htmlFor={`study_degrees.${index}.grade_numerical`}
                  >
                    {t("FINAL_GRADE")} :{" "}
                    <span style={{ color: "red", fontSize: "25px" }}>*</span>
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    readOnly={isReadOnly}
                    {...register(`study_degrees.${index}.grade_numerical`)}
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
                    onChange={(e) => {
                      const formattedValue = sanitizeNumericalGradeValue(
                        e.target.value
                      );
                      setValue(
                        `study_degrees.${index}.grade_numerical`,
                        formattedValue
                      );
                    }}
                    placeholder={t("FINAL_GRADE")}
                    id={`study_degrees.${index}.grade_numerical`}
                    min="0"
                  />
                  <label
                    htmlFor={`study_degrees.${index}.grade_numerical_best`}
                  >
                    {t("HIGH_SCORE")} :{" "}
                    <span style={{ color: "red", fontSize: "25px" }}>*</span>
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    readOnly={isReadOnly}
                    {...register(`study_degrees.${index}.grade_numerical_best`)}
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
                    onChange={(e) => {
                      const formattedValue = sanitizeNumericalGradeValue(
                        e.target.value
                      );
                      setValue(
                        `study_degrees.${index}.grade_numerical_best`,
                        formattedValue
                      );
                    }}
                    id={`study_degrees.${index}.grade_numerical_best`}
                    placeholder={t("HIGH_SCORE")}
                  />
                  <label htmlFor={`study_degrees.${index}.grade_numerical_min`}>
                    {t("LOW_SCORE")} :{" "}
                    <span style={{ color: "red", fontSize: "25px" }}>*</span>
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    readOnly={isReadOnly}
                    {...register(`study_degrees.${index}.grade_numerical_min`)}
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
                    onChange={(e) => {
                      const formattedValue = sanitizeNumericalGradeValue(
                        e.target.value
                      );
                      setValue(
                        `study_degrees.${index}.grade_numerical_min`,
                        formattedValue
                      );
                    }}
                    id={`study_degrees.${index}.grade_numerical_min`}
                    placeholder={t("LOW_SCORE")}
                  />
                </div>
              </div>
            )}
            {gradeOther && (
              <div style={{ marginTop: "15px" }}>
                <div style={{ marginTop: "25px", marginBottom: "25px" }}>
                  <p
                    dangerouslySetInnerHTML={{
                      __html: t("GRADE_DESC_ALPHA"),
                    }}
                  ></p>
                </div>
                <div className="form-group">
                  <label
                    style={{ fontWeight: "normal" }}
                    htmlFor={`study_degrees.${index}.grade_other`}
                  >
                    {t("FINAL_GRADE")} :{" "}
                    <span style={{ color: "red", fontSize: "25px" }}>*</span>
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    readOnly={isReadOnly}
                    id={`study_degrees.${index}.grade_other`}
                    placeholder={t("FINAL_GRADE")}
                    {...register(`study_degrees.${index}.grade_other`)}
                  />
                  <label htmlFor={`study_degrees.${index}.grade_other_best`}>
                    {t("HIGH_SCORE")} :{" "}
                    <span style={{ color: "red", fontSize: "25px" }}>*</span>
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    readOnly={isReadOnly}
                    id={`study_degrees.${index}.grade_other_best`}
                    {...register(`study_degrees.${index}.grade_other_best`)}
                    placeholder={t("HIGH_SCORE")}
                  />
                  <label htmlFor={`study_degrees.${index}.grade_other_min`}>
                    {t("LOW_SCORE")} :{" "}
                    <span style={{ color: "red", fontSize: "25px" }}>*</span>
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    readOnly={isReadOnly}
                    id={`study_degrees.${index}.grade_other_min`}
                    {...register(`study_degrees.${index}.grade_other_min`)}
                    placeholder={t("LOW_SCORE")}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(DegreeData);
