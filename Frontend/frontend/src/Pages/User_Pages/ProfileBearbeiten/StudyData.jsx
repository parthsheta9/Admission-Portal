import { useFormContext } from "react-hook-form";

const StudyData = () => {
  const { register } = useFormContext();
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
        <p
          style={{ fontWeight: "bold", marginBottom: "10px", fontSize: "18px" }}
        >
          Progress of study
        </p>
        <div className="credit-group">
          <label htmlFor="degreeCompleted" style={{ fontSize: "18px" }}>
            Have you achieved all credits necessary for the final degree and do
            you have a university degree certificate?
          </label>
          <select id="degreeCompleted" {...register("degreeCompleted")}>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>

          <label htmlFor="creditsAccomplished" style={{ fontSize: "18px" }}>
            <img
              src="http://134.76.17.234/img/arrow.png"
              style={{ width: "20px", height: "15px" }}
              alt="arrow"
            ></img>
            How many credits have you already accomplished (please notice that
            an amount of 150 credits has to be achieved for application)?
          </label>
          <input
            type="number"
            id="creditsAccomplished"
            {...register("creditsAccomplished")}
            placeholder="Number of Credits"
            style={{
              width: "272px",
              maxHeight: "35px",
            }}
          />

          <label htmlFor="degreeCertificate" style={{ fontSize: "18px" }}>
            <img
              src="http://134.76.17.234/img/arrow.png"
              style={{ width: "20px", height: "15px" }}
              alt="arrow"
            ></img>
            Do you have a university degree certificate?
          </label>
          <select
            className="input-design"
            id="degreeCertificate"
            {...register("degreeCertificate")}
          >
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>

          <label htmlFor="otherDegrees" style={{ fontSize: "18px" }}>
            Do you have other degrees achieved yet?
          </label>
          <select
            className="input-design"
            id="otherDegrees"
            {...register("otherDegrees")}
          >
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default StudyData;
