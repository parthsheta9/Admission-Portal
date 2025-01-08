// ApplicationPage1.js

import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import AddInternships from "../Courses/CommonComponents/AddInternships";
import CreateModuleRequirements from "../Courses/CommonComponents/CreateModuleRequirements";
import AddModules from "../Courses/CommonComponents/AddModules";
import AddWorkExperiences from "../Courses/CommonComponents/AddWorkExperiences";
import AddLanguage from "../Courses/CommonComponents/AddLanguage";
import NavBarUserPages from "../NavBarUserPages/NavBarUserPages";
import HeaderPage from "../Courses/CommonComponents/HeaderPage";
import SaveDataPopup from "../Courses/CommonComponents/SaveDataPopup";
import { useNavigate } from "react-router-dom";

const ApplicationPage1 = () => {
  // Initialize useState with your provided data
  const [skills, setSkills] = useState([
    {
      id: "9ab05e5c-1d2d-40c3-aef5-725ba33fa97a",
      application_id: "154e2ba7-e397-4d12-8073-3b1ed3de7e02",
      applicant_id: "13bab5e1-68ee-439f-be59-e614a8a4678f",
      german_proficiency_id: "56f57061-0de9-4de5-8eb7-dd89203bc175",
      english_proficiency_id: null,
      interests: "Viele",
      original: true,
      editing_locked: true,
      last_edited: "2024-12-12T11:23:08Z",
      editor_id: null,
      german_proficiency: true,
      english_proficiency: true,
      german_or_english_proficiency: true,
      further_languages: true,
      study_abroad: true,
      internship: true,
      work_experience: true,
      volunteering_and_leisure: true,
      requirements: [
        {
          id: "f0ec4fa2-f63a-4a69-9f8b-0b2a71bd7d90",
          application_form_id: "9ab05e5c-1d2d-40c3-aef5-725ba33fa97a",
          ranking: false,
          name_de: "Betriebswirtschaftslehre und Volkswirtschaftslehre",
          name_en: "Business administration and economics",
          part_show: true,
          part_ranking: true,
          part_name_de:
            "Finanzwirtschaft, Controlling, externe Rechnungslegung/Wirtschaftsprüfung, Unternehmensbesteuerung, Mikroökonomik und Finanzwissenschaft",
          part_name_en:
            "Finance, controlling, external accounting/auditing, corporate taxation, microeconomics and finance",
          sub_part_show: true,
          sub_part_ranking: true,
          sub_part_name_de:
            "Kapitalmarkttheorie, Finanzmanagement, wert- und finanzorientiertes Controlling, kapitalmarktorientierte Rechnungslegung und Betriebwirtschaftliche Steuerlehre",
          sub_part_name_en:
            "Capital market theory, financial management, value and finance-oriented controlling, capital market-oriented accounting and business taxation",
          description_de: "",
          description_en: "",
          part_description_de: "",
          part_description_en: "",
          credits: 60,
          part_credits: 30,
          sub_part_credits: 18,
          completed_modules: [
            {
              id: "99270ac4-0bce-4007-b9d3-72dff7859254",
              university__name: "Georg",
              module_name: "Steuern",
              credits: 6,
            },
          ],
        },
      ],
      language_skills: [
        {
          id: "35475880-f904-5991-9f6f-c7cd61f71149",
          name: "English",
          level: "Level 2",
          certificate: "Certificate name",
        },
      ],
      studies_abroad: [
        {
          id: "35475880-f904-5991-9f6f-c7cd61f71149",
          university_id: "35475880-f904-5991-9f6f-c7cd61f71149",
          duration: 6,
          faculty_name: "Faculty of Science",
          city: "Ljubljana",
          country_id: "35475880-f904-5991-9f6f-c7cd61f71149",
          mandatory: true,
        },
      ],
      internships: [
        {
          id: "35475880-f904-5991-9f6f-c7cd61f71149",
          company_name: "ABC Corp",
          branch: "IT",
          department: "Software Development",
          city: "Berlin",
          country_id: "35475880-f904-5991-9f6f-c7cd61f71149",
          duration: 3,
          description: "Developed software solutions",
        },
      ],
      trainings: [
        {
          id: "996c3b28-5769-4821-bd66-1406cc113588",
          skills_id: "dd34b8b2-3096-4b17-b820-ad95175c6449",
          type_id: "804b579a-8f2e-4a60-b4d9-b727d283baa6",
          department_id: "123b0283-21ea-4600-9fcc-2ee202e94718",
          industry_id: "213678cf-2ef3-4f51-accf-ee96cf7cb2f5",
          company_name: "Zufall",
          city: "Göttingen",
          country_id: "baf2776c-b713-45ce-9946-04f0b3fd6fd1",
          duration: "1",
        },
      ],
      experiences: [
        {
          id: "35475880-f904-5991-9f6f-c7cd61f71149",
          company_name: "Volunteer Org",
          branch: "Non-profit",
          department: "Community Service",
          city: "Berlin",
          country_id: "35475880-f904-5991-9f6f-c7cd61f71149",
          duration: 12,
          description: "Worked on various community service projects",
        },
      ],
    },
  ]);
  const [data, setData] = useState({
    intership: true,
    work_experience: true,
    language_proficiency: true,
    data: [
      {
        id: 1,
        name_de: "Mathematik credits",
        part_name_de: "Statistik credits",
        sub_part_name_de: "Data science credits",
        description_de: "Survey on completed modules in test (prerequisites)",
        credits: 30,
        part_credits: 15,
        sub_part_credits: 10,
        modules: [],
      },
      {
        id: 2,
        name_de: "Deutscher Name",
        part_name_de: "Deutscher Name des Teilbereichs",
        sub_part_name_de: "Deutscher Name des Unter-Teilbereichs",
        description_de: "Deutsche Beschreibung",
        credits: 30,
        part_credits: 15,
        sub_part_credits: 10,
        modules: [],
      },
    ],
  });

  const methods = useForm({
    defaultValues: {
      requirement_0_modules: [{ module_title: "", uni_name: "", credits: "" }],
      requirement_1_modules: [{ module_title: "", uni_name: "", credits: "" }],
      internships: [{ organization: "", role: "", duration: "" }],
      work_experience: [{ company: "", role: "", duration: "" }],
      language_proficiency: [{ language: "", level: "" }],
    },
  });

  const {
    handleSubmit,
    formState: { errors },
  } = methods;

  const navigate = useNavigate();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const onSubmit = (formData) => {
    console.log("Form Data:", formData);
    setIsDialogOpen(true);
  };

  const handlePopupContinue = () => {
    setIsDialogOpen(false);
    navigate("/applicationPage2");
  };

  return (
    <div>
      <NavBarUserPages
        coursePage="/FinTaxAcc"
        navBarBackgroundColor="#C8C8C8"
      />
      <HeaderPage
        headerText="ONLINE APPLICATION FORM FOR THE MASTER'S PROGRAM IN FINANZEN,
          RECHNUNGSWESEN UND STEUERN"
      ></HeaderPage>
      <FormProvider {...methods}>
        <div>
          <div className="module-container">
            <div className="component-container">
              <b style={{ marginTop: "30px" }}>
                Knowledge for the Master's degree in Finance, Accounting and
                Taxes
              </b>
              <div className="subtle-line"></div>
              <form onSubmit={handleSubmit(onSubmit)}>
                {data.data.map((item, itemIndex) => (
                  <React.Fragment key={`requirement_${item.id}`}>
                    <CreateModuleRequirements
                      data={item}
                      errors={errors}
                      prefix={`requirement_${itemIndex}`}
                    />
                    {/* Pass unique name for each AddModules */}
                    <AddModules name={`requirement_${itemIndex}_modules`} />
                  </React.Fragment>
                ))}

                {data.intership && (
                  <AddInternships errors={errors} name={`internships`} />
                )}
                {data.work_experience && (
                  <AddWorkExperiences
                    errors={errors}
                    name={`work_experience`}
                  />
                )}
                {data.language_proficiency && (
                  <AddLanguage errors={errors} name={`language_proficiency`} />
                )}
                <button type="submit" className="continue-btn">
                  Save & Continue
                </button>
              </form>
            </div>
          </div>
        </div>
      </FormProvider>
      <SaveDataPopup
        headerText="Your data has been saved."
        bodyText={[
          "The module services you entered are shown below:",
          " In the first section of mathematics, statistics or econometrics you have so far entered ${totalCreditsModules1} credits of the minimum 12 credits required.",
          " In the second section of business administration and economics, you have so far entered ${totalCreditsModules2} credits of the minimum required 60 credits.",
          "After saving you will be redirected to the last page of the application form.",
        ]}
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
        navPath="/course/page2"
        onConfirm={handlePopupContinue}
      />
    </div>
  );
};

export default ApplicationPage1;
