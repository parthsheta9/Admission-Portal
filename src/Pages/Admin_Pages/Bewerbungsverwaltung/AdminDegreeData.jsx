import React, { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";

const AdminDegreeData = ({ index }) => {
  const { register, setValue, control } = useFormContext();
  const { t } = useTranslation();

  const originalUserData =
    useWatch({
      name: `study_degrees.${index}`,
      control,
    }) || {};

  const adminData =
    useWatch({
      name: `study_degrees_admin.${index}`,
      control,
    }) || {};

  const gradeGermanActive = adminData.gradeGerman;
  const gradeNumericalActive = adminData.gradeNumerical;
  const gradeOtherActive = adminData.gradeOther;

  const gradingSelected = !!(
    gradeGermanActive ||
    gradeNumericalActive ||
    gradeOtherActive
  );

  const hasOriginalGerman = !!originalUserData.grade_german;
  const hasOriginalNumerical =
    !!originalUserData.grade_numerical ||
    !!originalUserData.grade_numerical_best ||
    !!originalUserData.grade_numerical_min;
  const hasOriginalOther =
    !!originalUserData.grade_other ||
    !!originalUserData.grade_other_best ||
    !!originalUserData.grade_other_min;

  useEffect(() => {
    const base = `study_degrees_admin.${index}`;

    if (gradingSelected) return;

    if (
      hasOriginalGerman ||
      (!hasOriginalGerman && !hasOriginalNumerical && !hasOriginalOther)
    ) {
      setValue(`${base}.gradeGerman`, true);
      setValue(`${base}.gradeNumerical`, false);
      setValue(`${base}.gradeOther`, false);
    } else if (hasOriginalNumerical) {
      setValue(`${base}.gradeGerman`, false);
      setValue(`${base}.gradeNumerical`, true);
      setValue(`${base}.gradeOther`, false);
    } else if (hasOriginalOther) {
      setValue(`${base}.gradeGerman`, false);
      setValue(`${base}.gradeNumerical`, false);
      setValue(`${base}.gradeOther`, true);
    }
  }, [
    gradingSelected,
    hasOriginalGerman,
    hasOriginalNumerical,
    hasOriginalOther,
    index,
    setValue,
  ]);

  const handleGradeChange = (gradingSystem) => {
    const base = `study_degrees_admin.${index}`;
    setValue(`${base}.gradeGerman`, false);
    setValue(`${base}.gradeNumerical`, false);
    setValue(`${base}.gradeOther`, false);
    setValue(`${base}.${gradingSystem}`, true);
  };

  const sanitizeNumericalGradeValue = (value) => {
    const normalized = String(value ?? "")
      .replace(/,/g, ".")
      .replace(/[^0-9.]/g, "");

    const [intPart, ...decParts] = normalized.split(".");
    if (decParts.length === 0) return intPart;
    return `${intPart}.${decParts.join("")}`;
  };

  const base = `study_degrees_admin.${index}`;

  return (
    <div>
      <div className="centerAll">
        <div className="profile-form">
          <p className="sec-header">{t("FINAL_GRADE")} (Admin Edit)</p>

          <p>{t("GRADE_INSTRUCTION")}</p>

          <div className="grade-container">
            <table>
              <tbody>
                <tr className="grade-table-row">
                  <td>
                    <button
                      className={`btn-grading ${gradeGermanActive ? "btn-grading--active" : ""}`}
                      type="button"
                      onClick={() => handleGradeChange("gradeGerman")}
                    >
                      {t("GRADING")}: {t("GERMAN")}
                    </button>
                  </td>
                  <td>
                    <button
                      className={`btn-grading ${gradeNumericalActive ? "btn-grading--active" : ""}`}
                      type="button"
                      onClick={() => handleGradeChange("gradeNumerical")}
                    >
                      {t("GRADING")} ({t("NUMERIC")})
                    </button>
                  </td>
                  <td>
                    <button
                      className={`btn-grading ${gradeOtherActive ? "btn-grading--active" : ""}`}
                      type="button"
                      onClick={() => handleGradeChange("gradeOther")}
                    >
                      {t("GRADING")} ({t("ALPHABRIC")})
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>

            {gradeGermanActive && (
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

            {gradeNumericalActive && (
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
                      const formatted = sanitizeNumericalGradeValue(
                        e.target.value
                      );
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
                    onKeyDown={(e) => {
                      if (["e", "E", "+", "-"].includes(e.key))
                        e.preventDefault();
                    }}
                    onChange={(e) => {
                      const formatted = sanitizeNumericalGradeValue(
                        e.target.value
                      );
                      setValue(`${base}.grade_numerical_best`, formatted);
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
                    onChange={(e) => {
                      const formatted = sanitizeNumericalGradeValue(
                        e.target.value
                      );
                      setValue(`${base}.grade_numerical_min`, formatted);
                    }}
                  />
                </div>
              </div>
            )}

            {gradeOtherActive && (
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
