import React, { useState } from "react";
import Header from "../AdminCommonComponents/Header";

const KOMMISSION = () => {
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
        headerDescription="List of all Commission memebers"
        buttons={[
          {
            text: "Add commission members",
            onClick: handleEnterModule,
            type: "submit",
            bgColor: "#337AB7",
            style: { width: "350px" },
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
      </Header>
    </div>
  );
};

export default KOMMISSION;
