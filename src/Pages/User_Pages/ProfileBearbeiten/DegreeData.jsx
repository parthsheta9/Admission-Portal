import React, { useEffect } from "react";
import "./ProfileBearbeiten.css";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

const DegreeData = ({ index }) => {
  const { register, setValue, watch } = useFormContext();
  const { t } = useTranslation();

  const gradeGerman = watch("gradeGerman");
  const gradeNumerical = watch("gradeNumerical");
  const gradeOther = watch("gradeOther");

  useEffect(() => {
    setValue("gradeGerman", true);
  }, [setValue]);

  const handleGradeChange = (gradingSystem) => {
    setValue("gradeGerman");
    setValue("gradeNumerical", false);
    setValue("gradeOther", false);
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
                      htmlFor={`study_degrees.${index}.grade_german`}
                    >
                      {t("FINAL_GRADE")} :
                    </label>
                    <input
                      className="input-design"
                      type="text"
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
                  <p style={{ marginTop: "25px", marginBottom: "25px" }}>
                    <p
                      dangerouslySetInnerHTML={{ __html: t("GRADE_DESC_NUM") }}
                    ></p>
                  </p>
                  <div className="form-group">
                    <label
                      style={{ fontWeight: "normal" }}
                      htmlFor={`study_degrees.${index}.grade_numerical`}
                    >
                      {t("FINAL_GRADE")} :
                    </label>
                    <input
                      className="input-design"
                      type="text"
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
                        let formattedValue = e.target.value
                          .replace(/[^0-9.,]/g, "")
                          .replace(/,/g, ".");
                        setValue(
                          `study_degrees.${index}.grade_numerical`,
                          formattedValue
                        );
                      }}
                      placeholder={t("FINAL_GRADE")}
                      id={`study_degrees.${index}.grade_numerical`}
                      {...register(`study_degrees.${index}.grade_numerical`)}
                      min="0"
                    />
                    <label
                      htmlFor={`study_degrees.${index}.grade_numerical_best`}
                    >
                      {t("HIGH_SCORE")} :
                    </label>
                    <input
                      className="input-design"
                      type="text"
                      onChange={(e) => {
                        let formattedValue = e.target.value
                          .replace(/[^0-9.,]/g, "")
                          .replace(/,/g, ".");
                        setValue(
                          `study_degrees.${index}.grade_numerical`,
                          formattedValue
                        );
                      }}
                      onInput={(e) => {
                        e.target.value = e.target.value
                          .replace(/[^0-9.,]/g, "")
                          .replace(/,/g, ".");
                      }}
                      id={`study_degrees.${index}.grade_numerical_best`}
                      {...register(
                        `study_degrees.${index}.grade_numerical_best`
                      )}
                      placeholder={t("HIGH_SCORE")}
                    />
                    <label
                      htmlFor={`study_degrees.${index}.grade_numerical_min`}
                    >
                      {t("LOW_SCORE")} :
                    </label>
                    <input
                      className="input-design"
                      type="text"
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
                      onInput={(e) => {
                        e.target.value = e.target.value
                          .replace(/[^0-9.,]/g, "")
                          .replace(/,/g, ".");
                      }}
                      id={`study_degrees.${index}.grade_numerical_min`}
                      {...register(
                        `study_degrees.${index}.grade_numerical_min`
                      )}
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
                      htmlFor={`study_degrees.${index}.grade_other`}
                    >
                      {t("FINAL_GRADE")} :
                    </label>
                    <input
                      className="input-design"
                      type="text"
                      id={`study_degrees.${index}.grade_other`}
                      placeholder={t("FINAL_GRADE")}
                      {...register(`study_degrees.${index}.grade_other`)}
                    />
                    <label htmlFor={`study_degrees.${index}.grade_other_best`}>
                      {t("HIGH_SCORE")} :
                    </label>
                    <input
                      className="input-design"
                      type="text"
                      id={`study_degrees.${index}.grade_other_best`}
                      {...register(`study_degrees.${index}.grade_other_best`)}
                      placeholder={t("HIGH_SCORE")}
                    />
                    <label htmlFor={`study_degrees.${index}.grade_other_min`}>
                      {t("LOW_SCORE")} :
                    </label>
                    <input
                      className="input-design"
                      type="text"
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
    </div>
  );
};

export default React.memo(DegreeData);
