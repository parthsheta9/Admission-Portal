import React, { useEffect } from "react";
import { FormProvider, useForm, useFieldArray } from "react-hook-form";
import AddInternships from "../../User_Pages/Courses/CommonComponents/AddInternships";
import AddWorkExperiences from "../../User_Pages/Courses/CommonComponents/AddWorkExperiences";
import AddStuddyAbroad from "../../User_Pages/Courses/CommonComponents/AddStuddyAbroad";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getskillsData } from "../../../Apis/Admin_APIs/BewerbungsVerwaltungs_APIs";
import LoadingAnimation from "../../User_Pages/LoadingAnimation/LoadingAnimation";

const WorkRelatedData = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("faculty/Bewerbungsverwaltung");
  };

  const application_id = localStorage.getItem("application_id");
  console.log(application_id);

  const methods = useForm({
    defaultValues: {
      Study_abroad: [],
      Internship_Data: [],
      trainings: [],
      experiences: [],
    },
  });
  const { control, reset } = methods;

  const {
    data: skillsData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["skillsData", application_id],
    queryFn: () => getskillsData(application_id),
    enabled: Boolean(application_id),
  });

  useEffect(() => {
    if (skillsData?.data) {
      console.log("skillsData", skillsData);
      const {
        studies_abroad = [],
        internships = [],
        trainings = [],
        experiences = [],
      } = skillsData.data;

      reset({
        Study_abroad: studies_abroad.map((item) => ({
          duration: item.duration,
          university_id: item.university_id,
          faculty_name: item.faculty_name,
          city: item.city,
          country_id: item.country_id,
          mandatory: item.mandatory,
        })),
        Internship_Data: internships.map((item) => ({
          company_name: item.company_name,
          industry_id: item.industry_id,
          department_id: item.department_id,
          city: item.city,
          country_id: item.country_id,
          duration: item.duration,
          description: item.description,
        })),
        trainings: trainings.map((item) => ({
          type_id: item.type_id,
          company_name: item.company_name,
          industry_id: item.industry_id,
          department_id: item.department_id,
          duration: item.duration,
          city: item.city,
          country_id: item.country_id,
        })),
        experiences: experiences.map((item) => ({
          company_name: item.company_name,
          industry_id: item.industry_id,
          department_id: item.department_id,
          duration: item.duration,
          description: item.description,
          city: item.city,
          country_id: item.country_id,
        })),
      });
    }
  }, [skillsData, reset]);

  const { fields: studyFields } = useFieldArray({
    control,
    name: "Study_abroad",
  });
  const { fields: internshipFields } = useFieldArray({
    control,
    name: "Internship_Data",
  });
  const { fields: trainingFields } = useFieldArray({
    control,
    name: "trainings",
  });
  const { fields: experienceFields } = useFieldArray({
    control,
    name: "experiences",
  });

  if (isLoading) {
    return <LoadingAnimation />;
  }

  return (
    <div>
      <FormProvider {...methods}>
        <div className="profile-form">
          {/* Study Abroad */}
          {studyFields.map((field, index) => (
            <AddStuddyAbroad
              key={field.id}
              name="Study_abroad"
              index={index}
              isReadOnly={true}
            />
          ))}

          {/* Internships */}
          {internshipFields.map((field, index) => (
            <AddInternships
              key={field.id}
              name="Internship_Data"
              index={index}
              isReadOnly={true}
            />
          ))}

          {/* Trainings */}
          {trainingFields.map((field, index) => (
            <AddWorkExperiences
              key={field.id}
              name1="" // child should read from `trainings`
              name2="trainings"
              index={index}
              isReadOnly={true}
            />
          ))}

          {/* Work Experiences */}
          {experienceFields.map((field, index) => (
            <AddWorkExperiences
              key={field.id}
              name1="" // not used for experiences
              name2="experiences"
              index={index}
              isReadOnly={true}
            />
          ))}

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
