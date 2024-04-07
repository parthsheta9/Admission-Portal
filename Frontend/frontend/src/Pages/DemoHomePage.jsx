import React, { useState, useEffect, useContext } from "react";
import AuthContext from "../contexts/AuthContext";

const HomePage = () => {
  let [data, setData] = useState([]);
  let { authTokens, logoutUser } = useContext(AuthContext);

  useEffect(() => {
    getData();
  }, []);

  let getData = async () => {
    let response = await fetch("/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + String(authTokens.access),
      },
    });
    let data = await response.json();

    if (response.status === 200) {
      setData(data);
    } else if (response.statusText === "Unauthorized") {
      logoutUser();
    }
  };
  console.log(data);

  return (
    <div>
      <p>You are logged to the home page!</p>
    </div>
  );
};

export default HomePage;
