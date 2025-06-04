import React from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

const FurtherInformaton = ({ isReadOnly }) => {
  const methods = useForm({});

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
    setValue,
    watch,
  } = methods;
  const successfulCompMaster = watch("successfulCompletion");
  const failedMaster = watch("failedExam");

  const { t, i18n } = useTranslation();
  return (
    <>
      <div style={{ marginTop: "60px", maxWidth: "1075px" }}>
        <p
          style={{
            fontSize: "35px",
            marginTop: "25px",
            marginBottom: "20px",
            fontWeight: "bold",
          }}
        >
          {t("FURTHER_MANDATORY")}
        </p>
        <div className="line"></div>

        {/* Successful Master Completion */}

        <div>
          <div className="form-group" style={{ margin: "20px 0px 20px 0px" }}>
            <label>{t("DEGREE_COMPLETE")}</label>
            <select
              {...register("successfulCompletion")}
              disabled={isReadOnly}
              style={{
                borderColor: "#696969",
                borderRadius: "2.5px",
              }}
            >
              <option value="" disabled>
                {t("PLEASE_SELECT")}
              </option>
              <option value="true">{t("YES")}</option>
              <option value="false">{t("NO")}</option>
            </select>
          </div>
          {successfulCompMaster === "true" && (
            <div className="form-group">
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: "20px",
                }}
              >
                <img
                  src="http://134.76.17.234/img/arrow.png"
                  style={{
                    width: "20px",
                    height: "15px",
                    marginTop: "17px",
                  }}
                  alt="arrow"
                ></img>
                <label>{t("WHICH_COURSE")}</label>
              </div>

              <input
                placeholder={t("CLOSELY_RELATED_MASTER")}
                type="text"
                readOnly={isReadOnly}
                name="uniCourseData1"
                {...register("uniCourseData1")}
                style={{
                  minHeight: "80px",
                  minWidth: "520px",
                  backgroundColor: errors?.uniCourseData1 ? "#F8E4E4" : "white",
                  borderColor: errors?.uniCourseData1 ? "#a94442" : "#696969",
                }}
              ></input>
              {errors.uniCourseData1 && (
                <p style={{ color: "#a94442" }}>
                  {errors.uniCourseData1.message}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Failed Master's Program */}

        <div>
          <div className="form-group" style={{ margin: "20px 0px 20px 0px" }}>
            <label>{t("FAILED_DEGREE")}</label>
            <select
              {...register("failedExam")}
              disabled={isReadOnly}
              style={{
                borderColor: "#696969",
                borderRadius: "2.5px",
              }}
            >
              <option value="" disabled>
                {t("PLEASE_SELECT")}
              </option>
              <option value="true">{t("YES")}</option>
              <option value="false">{t("NO")}</option>
            </select>
          </div>
          {failedMaster === "true" && (
            <div className="form-group">
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: "20px",
                }}
              >
                <img
                  src="http://134.76.17.234/img/arrow.png"
                  style={{
                    width: "20px",
                    height: "15px",
                    marginTop: "17px",
                  }}
                  alt="arrow"
                ></img>
                <label>{t("WHICH_COURSE")}</label>
              </div>

              <input
                placeholder={t("CLOSELY_RELATED_MASTER")}
                name="uniCourseData2"
                type="text"
                readOnly={isReadOnly}
                {...register("uniCourseData2")}
                style={{
                  minHeight: "80px",
                  minWidth: "520px",
                  backgroundColor: errors?.uniCourseData2 ? "#F8E4E4" : "white",
                  borderColor: errors?.uniCourseData2 ? "#a94442" : "#696969",
                }}
              ></input>
              {errors.uniCourseData2 && (
                <p style={{ color: "#a94442" }}>
                  {errors.uniCourseData2.message}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default FurtherInformaton;
