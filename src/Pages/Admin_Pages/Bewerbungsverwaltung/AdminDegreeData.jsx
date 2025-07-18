import React, { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";

const AdminDegreeData = ({ index }) => {
  const { register, setValue, control } = useFormContext();
  const { t } = useTranslation();

  // Watch the admin copy of the row
  const studyDegree =
    useWatch({
      name: `study_degrees_admin.${index}`,
      control,
    }) || {};

  const gradeGerman = studyDegree.gradeGerman;
  const gradeNumerical = studyDegree.gradeNumerical;
  const gradeOther = studyDegree.gradeOther;

  const hasGradeGerman = !!studyDegree.grade_german;
  const hasGradeNumerical =
    !!studyDegree.grade_numerical ||
    !!studyDegree.grade_numerical_best ||
    !!studyDegree.grade_numerical_min;
  const hasGradeOther =
    !!studyDegree.grade_other ||
    !!studyDegree.grade_other_best ||
    !!studyDegree.grade_other_min;

  // On mount / change, default the flags if none set
  useEffect(() => {
    if (!hasGradeGerman && !hasGradeNumerical && !hasGradeOther) {
      setValue(`study_degrees_admin.${index}.gradeGerman`, true);
      setValue(`study_degrees_admin.${index}.gradeNumerical`, false);
      setValue(`study_degrees_admin.${index}.gradeOther`, false);
    } else if (hasGradeGerman) {
      setValue(`study_degrees_admin.${index}.gradeGerman`, true);
      setValue(`study_degrees_admin.${index}.gradeNumerical`, false);
      setValue(`study_degrees_admin.${index}.gradeOther`, false);
    } else if (hasGradeNumerical) {
      setValue(`study_degrees_admin.${index}.gradeGerman`, false);
      setValue(`study_degrees_admin.${index}.gradeNumerical`, true);
      setValue(`study_degrees_admin.${index}.gradeOther`, false);
    } else if (hasGradeOther) {
      setValue(`study_degrees_admin.${index}.gradeGerman`, false);
      setValue(`study_degrees_admin.${index}.gradeNumerical`, false);
      setValue(`study_degrees_admin.${index}.gradeOther`, true);
    }
  }, [hasGradeGerman, hasGradeNumerical, hasGradeOther, index, setValue]);

  const handleGradeChange = (gradingSystem) => {
    setValue(`study_degrees_admin.${index}.gradeGerman`, false);
    setValue(`study_degrees_admin.${index}.gradeNumerical`, false);
    setValue(`study_degrees_admin.${index}.gradeOther`, false);
    setValue(`study_degrees_admin.${index}.${gradingSystem}`, true);
  };

  const base = `study_degrees_admin.${index}`;

  return (
    <div>
      <div className="centerAll">
        <div className="profile-form">
          <p className="sec-header">{t("FINAL_GRADE")}</p>

          <p>{t("GRADE_INSTRUCTION")}</p>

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
                      {t("GRADING")}: {t("GERMAN")}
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
                <div style={{ marginTop: "25px", marginBottom: "25px" }}>
                  <p dangerouslySetInnerHTML={{ __html: t("GRADE_DESC") }}></p>
                </div>
                <div className="form-group">
                  <label htmlFor={`${base}.grade_german`}>
                    {t("FINAL_GRADE")}:
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    placeholder={t("FINAL_GRADE")}
                    {...register(`${base}.grade_german`)}
                    onChange={(e) => {
                      const formatted = e.target.value.replace(".", ",");
                      setValue(`${base}.grade_german`, formatted);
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
                  />
                </div>
                <div className="form-group">
                  <label htmlFor={`${base}.grade_numerical`}>
                    {t("FINAL_GRADE")}:
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    placeholder={t("FINAL_GRADE")}
                    {...register(`${base}.grade_numerical`)}
                    onKeyDown={(e) => {
                      if (["e", "E", "+", "-"].includes(e.key))
                        e.preventDefault();
                    }}
                    onChange={(e) => {
                      const formatted = e.target.value
                        .replace(/[^0-9.,]/g, "")
                        .replace(",", ".");
                      setValue(`${base}.grade_numerical`, formatted);
                    }}
                  />
                  <label htmlFor={`${base}.grade_numerical_best`}>
                    {t("HIGH_SCORE")}:
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    placeholder={t("HIGH_SCORE")}
                    {...register(`${base}.grade_numerical_best`)}
                    onInput={(e) => {
                      e.target.value = e.target.value
                        .replace(/[^0-9.,]/g, "")
                        .replace(",", ".");
                    }}
                  />
                  <label htmlFor={`${base}.grade_numerical_min`}>
                    {t("LOW_SCORE")}:
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    placeholder={t("LOW_SCORE")}
                    {...register(`${base}.grade_numerical_min`)}
                    onKeyDown={(e) => {
                      if (["e", "E", "+", "-"].includes(e.key))
                        e.preventDefault();
                    }}
                    onInput={(e) => {
                      e.target.value = e.target.value
                        .replace(/[^0-9.,]/g, "")
                        .replace(",", ".");
                    }}
                  />
                </div>
              </div>
            )}

            {gradeOther && (
              <div style={{ marginTop: "15px" }}>
                <div style={{ marginTop: "25px", marginBottom: "25px" }}>
                  <p
                    dangerouslySetInnerHTML={{ __html: t("GRADE_DESC_ALPHA") }}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor={`${base}.grade_other`}>
                    {t("FINAL_GRADE")}:
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    placeholder={t("FINAL_GRADE")}
                    {...register(`${base}.grade_other`)}
                  />
                  <label htmlFor={`${base}.grade_other_best`}>
                    {t("HIGH_SCORE")}:
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    placeholder={t("HIGH_SCORE")}
                    {...register(`${base}.grade_other_best`)}
                  />
                  <label htmlFor={`${base}.grade_other_min`}>
                    {t("LOW_SCORE")}:
                  </label>
                  <input
                    className="input-design"
                    type="text"
                    placeholder={t("LOW_SCORE")}
                    {...register(`${base}.grade_other_min`)}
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

export default React.memo(AdminDegreeData);
