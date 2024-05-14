import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";

import { useCommonFormContext } from "../../../../contexts/CommonFormContext";
import CRFModule1 from "./CRFModule1";
import CRFModule2 from "./CRFModule2";
import CRFModule3 from "./CRFModule3";
import CRFModule4 from "./CRFModule4";
import CRFModule5 from "./CRFModule5";
import CRFModule6 from "./CRFModule6";
import CRFModule7 from "./CRFModule7";
import BasicSaveDataPopup from "../CommonComponents/BasicSaveDataPopup";

import "./Module.css";
import { CourseRegistrationFormContext } from "../../../../contexts/CourseRegistrationFormContext";

const CourseRegistrationForm = () => {
  const { getValues } = useFormContext();
  const { isDialogOpen, setIsDialogOpen } = useCommonFormContext();

  const data = getValues();
  const sumOfCredits = data.modules?.reduce(
    (acc, curr) => acc + parseFloat(curr.credits || 0),
    0
  );

  const handleContinue = () => {
    setIsDialogOpen(true);
    console.log("Total Credits:", sumOfCredits);
  };

  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const response = await fetch("YOUR_API_ENDPOINT");
        // const data = await response.json();
        // setOptions(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching options:", error);
        setLoading(false);
      }
    };

    fetchOptions();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }
  return (
    <>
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
          ONLINE APPLICATION FORM FOR THE MASTER'S PROGRAM IN TESTSTUDIENGANG
          FOR THE SUMMER TERM 2024
        </h3>
      </div>

      <div className="module-container">
        <div className="component-container">
          <p style={{ fontSize: "22px" }}>
            Knowledge for the master’s program in Teststudiengang
          </p>
          <div className="line"></div>

          <form>
            <CourseRegistrationFormContext>
              <CRFModule1 />
              <CRFModule2 />
              <CRFModule3 />
              <CRFModule4 />
              <CRFModule5 />
              <CRFModule6 />
              <CRFModule7 />
              <button
                className="continue-btn"
                type="button"
                onClick={handleContinue}
              >
                Continue
              </button>
            </CourseRegistrationFormContext>
          </form>
          <BasicSaveDataPopup
            isDialogOpen={isDialogOpen}
            setIsDialogOpen={setIsDialogOpen}
            sumOfCredits={sumOfCredits}
          />
        </div>
      </div>
    </>
  );
};

export default CourseRegistrationForm;
