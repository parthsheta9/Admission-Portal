import { useState } from "react";
import { useFormContext } from "react-hook-form";

const UniData = () => {
  const { register } = useFormContext();
  const options = ["Munich", "Berlin"];
  const [collegeCountry, setCollegeCountry] = useState("");
  const [showDegreeOther, setShowDegreeOther] = useState(false);
  const [showCollegeTypeOther, setShowCollegeTypeOther] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        maxWidth: "1250px",
        padding: "20px",
      }}
    >
      <div>
        <p style={{ marginBottom: "10px" }} className="sec-header">
          Degree with which you are applying
        </p>
        <div class="subtle-line"></div>
        <div className="form-group" style={{ marginBottom: "10px" }}>
          <label htmlFor="degreeType">Type of degree (e.g. bachelor)</label>
          <select className="input" id="degreeType" {...register("degreeType")}>
            <option value="previousBachelor">
              Previous selection: Bachelor
            </option>
            <option value="bachelor">Bachelor</option>
            <option value="other">Other</option>
          </select>
        </div>
        {showDegreeOther && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.5fr 1.95fr",
              margin: "0px",
            }}
          >
            <label htmlFor="degreeType" style={{ fontWeight: "normal" }}>
              Which?
            </label>
            <input
              type="text"
              id="degreeOther"
              {...register("degreeOther")}
              placeholder="If other, which?"
            />
          </div>
        )}
        <div className="form-group">
          <label htmlFor="degreeProgramName">Name of the degree program:</label>
          <input
            className="input-design"
            type="text"
            id="degreeProgramName"
            {...register("degreeProgramName")}
            placeholder="Name of Degree Program"
          />

          <label htmlFor="collegeName">
            Name of the College or University:
          </label>
          <input
            className="input-design"
            type="text"
            id="collegeName"
            {...register("collegeName")}
            placeholder="Name of College or University"
          />

          <label htmlFor="collegePlace">
            Place of the College or University:
          </label>
          <input
            className="input-design"
            type="text"
            id="collegePlace"
            {...register("collegePlace")}
            placeholder="Place of the College or University"
          />

          <label htmlFor="collegeType">
            Type of the College or University:
          </label>
          <select
            className="input"
            id="collegeType"
            {...register("collegeType")}
          >
            <option value="previousUniversity">
              Previous selection: Wissenschaftliche Hochschule (Universität /
              Technische Hochschule)
            </option>
            <option value="universityTechnical">
              University / Technical College
            </option>
            <option value="universityAppliedScience">
              University of Applied Science
            </option>
            <option value="other">Other</option>
          </select>
          {showCollegeTypeOther && (
            <input
              className="input-design"
              type="text"
              id="collegeTypeOther"
              {...register("collegeTypeOther")}
              placeholder="Specify College Type"
            />
          )}

          <label htmlFor="CountryOftheUniversity">
            Country of the college or university:
          </label>
          <select
            type="text"
            id="collegeCountry"
            name="collegeCountry"
            className="input"
            placeholder="collegeCountry"
            {...register("collegeCountry")}
          >
            <option value="" disabled>
              Please select the Country
            </option>
            {options.map((option) => (
              <option key={option.id} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {collegeCountry && (
            <p>country of the college or university: {collegeCountry}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UniData;
