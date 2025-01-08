import React from "react";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

const StudyData = () => {
  const { register, watch } = useFormContext();
  const { t } = useTranslation();

  const degreeCompleted = watch("finished_degree", "Yes"); // default value is "Yes"
  const furtherDegrees = watch("further_degrees", "No"); // default value is "Yes"

  return (
    <div className="centerAll">
      <div className="profile-form">
        <p
          style={{ fontWeight: "bold", marginBottom: "10px", fontSize: "35px" }}
        >
          {t("PROGRESS_STUDY")}
        </p>
        <div className="form-group">
          <label htmlFor="finished_thesis" style={{ fontSize: "22px" }}>
            {t("COURSE_COMPLETION")}
          </label>
          <select
            style={{
              width: "100%",
              height: "50px",
            }}
            id="finished_degree"
            {...register("finished_degree")}
          >
            <option value="" disabled hidden>
              {t("PLEASE_SELECT")}
            </option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        {degreeCompleted === "No" && (
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div className="form-group">
              <label htmlFor="credits" style={{ fontSize: "22px" }}>
                <img
                  src="http://134.76.17.234/img/arrow.png"
                  style={{ width: "20px", height: "15px" }}
                  alt="arrow"
                ></img>
                {""} {""}
                {t("HOW_MANY_CREDIT")}
              </label>
              <input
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
                id="credits"
                {...register("credits")}
                placeholder="Credits"
                style={{
                  width: "100%",
                  height: "50px",
                }}
              />
            </div>
            <div className="form-group">
              <label htmlFor="finished_thesis" style={{ fontSize: "22px" }}>
                <img
                  src="http://134.76.17.234/img/arrow.png"
                  style={{ width: "20px", height: "15px" }}
                  alt="arrow"
                ></img>
                {""} {""}
                {t("BACHELOR_COMPLETION")}
              </label>
              <select
                style={{
                  width: "100%",
                  height: "50px",
                }}
                id="finished_degree"
                {...register("finished_thesis")}
              >
                <option value="" disabled hidden>
                  {t("PLEASE_SELECT")}
                </option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </div>
        )}
        <div className="form-group">
          <label htmlFor="further_degrees" style={{ fontSize: "22px" }}>
            {t("OTHER_QUALIFICATION")}
          </label>
          <select
            style={{
              width: "100%",
              height: "50px",
            }}
            id="further_degrees"
            {...register("further_degrees")}
          >
            <option value="" disabled hidden>
              {t("PLEASE_SELECT")}
            </option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        {furtherDegrees === "Yes" && (
          <div className="form-group">
            <label htmlFor="further_degrees_yes" style={{ fontSize: "22px" }}>
              {t("WHICH")}
            </label>
            <input
              type="text"
              id="further_degrees_yes"
              {...register("further_degrees_yes")}
              placeholder={t("WHICH")}
              style={{
                width: "100%",
                height: "50px",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default StudyData;
