import React, { useState } from "react";
import Header from "../AdminCommonComponents/Header";

const DOUBLEDEGREE = () => {
  const moduleName=""
  const handleEnterModule = () => {
    console.log("Module saved:", moduleName, moduleCategory);
  };
  const [moduleCategory, setModuleCategory] = useState(
    "Please select the study program"
  );
  return (
    <div>
      <Header
        headerDescription="Processing of Double Degree"
        buttons={[
          {
            text: "Choose",
            onClick: handleEnterModule,
            type: "submit",
            bgColor: "#5Bc0DE",
            style: { width: "150px" },
          },
        ]}
      >
        <select
          className="dynamic-input-element"
          value={moduleCategory}
          onChange={(e) => setModuleCategory(e.target.value)}
          style={{ width: "100%", minWidth: "400px" }}
        >
          <option
            style={{ width: "100%" }}
            value="Please select the study program"
          >
            Please select the study program
          </option>
          <option value="FinTaxAcc">FinTaxAcc</option>
          <option value="MathEcoStat">MathEcoStat</option>
        </select>
        <select
          className="dynamic-input-element"
          value={moduleCategory}
          onChange={(e) => setModuleCategory(e.target.value)}
          style={{ width: "100%", minWidth: "400px" }}
        >
          <option
            style={{ width: "100%" }}
            value="Please select the study program"
          >
            Please select the Semester
          </option>
          <option value="FinTaxAcc">Winter 2024-25</option>
          <option value="MathEcoStat">Summer 2025</option>
        </select>
      </Header>
    </div>
  );
};

export default DOUBLEDEGREE;
