import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import AddInternships from "../../User_Pages/Courses/CommonComponents/AddInternships";
import AddWorkExperiences from "../../User_Pages/Courses/CommonComponents/AddWorkExperiences";
import AddStuddyAbroad from "../../User_Pages/Courses/CommonComponents/AddStuddyAbroad";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getModuleRequirements } from "../../../Apis/User_Apis/Course_Apis";

const WorkRelatedData = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("faculty/Bewerbungsverwaltung");
  };
  const methods = useForm({
    defaultValues: {
      Internship_Data: [
        {
          company: "",
          branch: "",
          activity: "",
          city: "",
          country: "",
          duration: "",
          description: "",
        },
      ],
      WorkExperiences_Data: [
        {
          company: "",
          branch: "",
          activity: "",
          duration: "",
          description: "",
        },
      ],
    },
  });
  const application_id = "7a63c97d-f84c-4606-bfff-2b15a7c7ee53";
  const {
    data: moduleRequirementsResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["moduleRequirements", application_id],
    queryFn: () => getModuleRequirements(application_id),
    enabled: Boolean(application_id),
  });

  return (
    <div>
      <FormProvider {...methods}>
        <div className="profile-form">
          <AddStuddyAbroad name="Study_abroad" isReadOnly={true} />
          <AddInternships name="Internship_Data" isReadOnly={true} />
          <AddWorkExperiences
            name1="training"
            name2="WorkExperiences_Data"
            isReadOnly={true}
          />

          <div
            style={{
              marginTop: "50px",
              marginBottom: "50px",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <button
              className="course-manage-btn"
              style={{
                backgroundColor: "#337AB7",
                color: "#fff",
                width: "100px",
                fontSize: "20px",
                padding: "5px",
                height: "50px",
              }}
              onClick={handleBack}
            >
              Back
            </button>
          </div>
        </div>
      </FormProvider>
    </div>
  );
};

export default WorkRelatedData;
