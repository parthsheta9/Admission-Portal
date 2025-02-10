import React from "react";
import { FormProvider, useForm } from "react-hook-form";
import AddInternships from "../../User_Pages/Courses/CommonComponents/AddInternships";
import AddWorkExperiences from "../../User_Pages/Courses/CommonComponents/AddWorkExperiences";
import AddExternalActivities from "../../User_Pages/Courses/CommonComponents/AddExternalActivities";
import { useNavigate } from "react-router-dom";

const WorkRelatedData = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("admin/Bewerbungsverwaltung");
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

  return (
    <div>
      <FormProvider {...methods}>
        <div className="profile-form">
          <p className="sec-header"> Study Abroad</p>
          <div class="subtle-line"></div>
          <p>
            Studying in a country other than that specified in 3. for the
            degree:
          </p>
          <AddInternships name="Internship_Data" isReadOnly={true} />
          <AddWorkExperiences name="WorkExperiences_Data" isReadOnly={true} />
          <AddExternalActivities isReadOnly={true} name="External_Activities" />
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
