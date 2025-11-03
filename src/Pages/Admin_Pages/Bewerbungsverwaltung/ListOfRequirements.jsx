import React, { useEffect, useState } from "react";
import Header from "../AdminCommonComponents/Header";
import { useNavigate } from "react-router-dom";
import DynamicTable from "../CommonComponentAdminPages/DynamicTable";
import { getObligations } from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import { useQuery } from "@tanstack/react-query";

const ListOfRequirements = () => {
  const application_id = localStorage.getItem("application_id");
  const requirement_id = localStorage.getItem("requirement_id");

  const {
    data: obligationsData,
    isError: obligationsDataError,
    isLoading: obligationsDataLoading,
  } = useQuery({
    queryKey: ["obligationsData", application_id, requirement_id],
    queryFn: () => getObligations(application_id, requirement_id),
    enabled: Boolean(application_id && requirement_id),
  });

  useEffect(() => {
    if (obligationsData) {
      console.log(obligationsData, "ObligationData");
    }
  }, [obligationsData]);

  const [rows, setRows] = useState([
    { id: 1, name: "ACB", area: "Maths", credits: 5 },
    { id: 2, name: "ACB", area: "Science", credits: 4 },
    { id: 3, name: "vvv", area: "Chemistry", credits: 6 },
    { id: 4, name: "ACB", area: "Physics", credits: 5 },
    { id: 5, name: "ACB", area: "Economics", credits: 4 },
    { id: 6, name: "vvv", area: "Finance", credits: 6 },
    { id: 7, name: "vvv", area: "Tax", credits: 5 },
    { id: 8, name: "ACB", area: "Business Informatics", credits: 4 },
    { id: 9, name: "ACB", area: "Data Sciecne", credits: 6 },
  ]);

  const handleDelete = (id) => {
    setRows((prevRows) => prevRows.filter((row) => row.id !== id));
  };

  const columns = [
    { field: "id", label: "Module ID", align: "center" },
    { field: "name", label: "Name of the module", align: "center" },
    { field: "area", label: "Area", align: "center" },
    { field: "credits", label: "Credits", align: "center" },
    {
      field: "functions",
      label: "Functions",
      align: "center",
    },
  ];

  const rowsWithDeleteButtons = rows.map((row) => ({
    ...row,
    functions: (
      <button
        onClick={() => handleDelete(row.id)}
        className="course-manage-btn course-manage-btn-danger"
      >
        <i className="fas fa-trash fa-lg"></i>
      </button>
    ),
  }));
  const navigate = useNavigate();
  const handleBack = () => {
    navigate("/faculty/Bewerbungsverwaltung");
  };
  return (
    <div>
      <div>
        <Header
          headerDescription="Management of the circulation of Lennard Wigbers"
          buttons={[
            {
              text: "Back",
              onClick: handleBack,
              type: "button",
              bgColor: "#337AB7",
              style: { width: "100px" },
            },
          ]}
        />
      </div>
      <DynamicTable
        tableWidth="1500px"
        columns={columns}
        rows={rowsWithDeleteButtons}
        page={0}
        totalPages={1}
      />
      <div style={{ height: "250px" }}></div>
    </div>
  );
};

export default ListOfRequirements;
