import React from "react";

import MESModule1 from "./MESModule1";
import CRFModule2 from "../CourseRegistrationForm/CRFModule2";
import MESModule2 from "./MESModule2";
import CRFModule5 from "../CourseRegistrationForm/CRFModule5";
import CRFModule6 from "../CourseRegistrationForm/CRFModule6";
import MESModule3 from "./MESModule3";
import MESModule4 from "./MESModule4";
import MESModule5 from "./MESModule5";
import MESModule6 from "./MESModule6";
import CRFModule7 from "../CourseRegistrationForm/CRFModule7";
import { FormProvider, useForm } from "react-hook-form";

const MathEcoStat = () => {
  const methods = useForm();
  return (
    <div>
      <div
        style={{
          marginTop: "3px",
          marginBottom: "5px",
          height: "50px",
          backgroundColor: "#8AB8CF",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <h3 className="header-texts">
          ONLINE APPLICATION FORM FOR THE MASTER'S PROGRAM IN Mathe, Statistik,
          Ökonometrie
        </h3>
      </div>
      <div className="module-container">
        <div className="component-container">
          <p style={{ fontSize: "22px" }}>
            Knowledge for the master’s program in TeststudiengangJuli2023
          </p>
          <div className="line"></div>
          <FormProvider {...methods}>
            <form>
              <MESModule1 />
              <CRFModule2 />
              <MESModule2 />
              <CRFModule2 />
              <CRFModule5 />
              <CRFModule6 />
              <MESModule3 />
              <MESModule4 />
              <MESModule5 />
              <MESModule6 />
              <CRFModule7 />
            </form>
          </FormProvider>

          <button className="continue-btn" type="submit">
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default MathEcoStat;
