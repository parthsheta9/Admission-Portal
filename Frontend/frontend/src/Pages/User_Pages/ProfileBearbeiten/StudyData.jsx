import React from "react";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

const StudyData = () => {
  const { register, watch } = useFormContext();
  const { t } = useTranslation();

  const degreeCompleted = watch("degreeCompleted", "Yes"); // default value is "Yes"
  const otherDegrees = watch("otherDegrees", "Yes"); // default value is "Yes"

  return (
    <div className="centerAll">
      <div className="profile-form">
        <p
          style={{ fontWeight: "bold", marginBottom: "10px", fontSize: "20px" }}
        >
          {t("PROGRESS_STUDY")}
        </p>
        <div className="credit-group">
          <label htmlFor="degreeCompleted" style={{ fontSize: "20px" }}>
            {t("COURSE_COMPLETION")}
          </label>
          <select
            style={{
              width: "100%",
              height: "50px",
            }}
            id="degreeCompleted"
            {...register("degreeCompleted")}
          >
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>

          {degreeCompleted === "No" && (
            <div className="form-group">
              <label htmlFor="creditsAccomplished" style={{ fontSize: "20px" }}>
                <img
                  src="http://134.76.17.234/img/arrow.png"
                  style={{ width: "20px", height: "15px" }}
                  alt="arrow"
                ></img>
                {t("HOW_MANY_CREDIT")}
              </label>
              <input
                type="number"
                id="creditsAccomplished"
                {...register("creditsAccomplished")}
                placeholder="Number of Credits"
                style={{
                  width: "100%",
                  height: "50px",
                }}
              />

              <label htmlFor="degreeCertificate" style={{ fontSize: "20px" }}>
                <img
                  src="http://134.76.17.234/img/arrow.png"
                  style={{ width: "20px", height: "15px" }}
                  alt="arrow"
                ></img>
                {t("BACHELOR_COMPLETION")}
              </label>
              <select
                style={{
                  width: "100%",
                  height: "50px",
                }}
                className="input-design"
                id="degreeCertificate"
                {...register("degreeCertificate")}
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          )}

          <label htmlFor="otherDegrees" style={{ fontSize: "20px" }}>
            {t("OTHER_QUALIFICATION")}
          </label>
          <select
            style={{
              width: "100%",
              height: "50px",
            }}
            className="input-design"
            id="otherDegrees"
            {...register("otherDegrees")}
          >
            <option value="Yes">Please Select</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>

          {otherDegrees === "Yes" && (
            <>
              <label htmlFor="otherDegreeDetails" style={{ fontSize: "20px" }}>
                {t("WHICH")}
              </label>
              <input
                type="text"
                id="otherDegreeDetails"
                {...register("otherDegreeDetails")}
                placeholder="Details of other degrees"
                style={{
                  width: "100%",
                  height: "50px",
                }}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudyData;
