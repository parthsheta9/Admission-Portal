import React, { useState, useEffect } from "react";
import Module1 from "./Module1";
import Module2 from "./Module2";
import Module3 from "./Module3";
import Module4 from "./Module4";
import Module5 from "./Module5";
import Module6 from "./Module6";
import Logo from "../../../components/Logo/Logo";
import "./Module.css";

const Module = () => {
  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const response = await fetch("YOUR_API_ENDPOINT");
        const data = await response.json();
        setOptions(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching options:", error);
        setLoading(false);
      }
    };

    fetchOptions();
  }, []);
  const handleSelectChange = (event) => {
    setSelectedOption(event.target.value);
  };

  if (loading) {
    return <p>Loading...</p>;
  }
  return (
    <div>
      <Logo />
      <div
        style={{
          marginTop: "3px",
          marginBottom: "5px",
          height: "40px",
          backgroundColor: "#8AB8CF",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "auto",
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
          <Module1 />
          <Module2 />
          <Module3 />
          <Module4 />
          <Module5 />
          <Module6 />
        </div>
      </div>
    </div>
  );
};

export default Module;

/*
 <label>Select an option:</label>
      <select value={selectedOption} onChange={handleSelectChange}>
        <option value="" disabled>
          Select an option
        </option>
        {options.map((option) => (
          <option key={option.id} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {selectedOption && <p>Selected option: {selectedOption}</p>}
    </div> */
