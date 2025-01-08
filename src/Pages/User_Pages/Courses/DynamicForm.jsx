import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import AddInternships from "./CommonComponents/AddInternships";
import CreateModuleRequirements from "./CommonComponents/CreateModuleRequirements";
import AddModules from "./CommonComponents/AddModules";
import AddWorkExperiences from "./CommonComponents/AddWorkExperiences";
import AddLanguage from "./CommonComponents/AddLanguage";
import NavBarUserPages from "../NavBarUserPages/NavBarUserPages";
import HeaderPage from "./CommonComponents/HeaderPage";

const mockData = [
  {
    intership: true,
    work_experience: true,
    language_proficiency: true,
    data: [
      {
        id: "375d7199-e0db-4275-81d0-5ef492142dfe",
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
        id: "489d7199-e0db-4275-81d0-5ef492142dfe",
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
  },
];

const DynamicForm = () => {
  const methods = useForm({
    defaultValues: {
      section_0_requirement_0_modules: [
        { module_title: "", uni_name: "", credits: "" },
      ],
      section_0_requirement_1_modules: [
        { module_title: "", uni_name: "", credits: "" },
      ],
      section_0_internships: [{ organization: "", role: "", duration: "" }],
      section_0_work_experience: [{ company: "", role: "", duration: "" }],
    },
  });

  const {
    handleSubmit,
    formState: { errors },
  } = methods;

  const onSubmit = (data) => {
    console.log(data);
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
                {mockData.map((section, sectionIndex) => (
                  <div key={`section_${sectionIndex}`}>
                    {section.data.map((item, itemIndex) => (
                      <React.Fragment
                        key={`section_${sectionIndex}_requirement_${item.id}`}
                      >
                        <CreateModuleRequirements
                          data={item}
                          errors={errors}
                          prefix={`section_${sectionIndex}_requirement_${itemIndex}`}
                        />
                        {/* Pass unique name for each AddModules */}
                        <AddModules
                          name={`section_${sectionIndex}_requirement_${itemIndex}_modules`}
                        />
                      </React.Fragment>
                    ))}

                    {section.intership && (
                      <AddInternships
                        key={`section_${sectionIndex}_internship`}
                        errors={errors}
                        name={`section_${sectionIndex}_internships`}
                        prefix={`section_${sectionIndex}_internship`}
                      />
                    )}
                    {section.work_experience && (
                      <AddWorkExperiences
                        key={`section_${sectionIndex}_work_experience`}
                        errors={errors}
                        name={`section_${sectionIndex}_work_experience`}
                        prefix={`section_${sectionIndex}_work_experience`}
                      />
                    )}
                    {section.language_proficiency && (
                      <AddLanguage
                        key={`section_${sectionIndex}_language_proficiency`}
                        errors={errors}
                        prefix={`section_${sectionIndex}_language_proficiency`}
                      />
                    )}
                  </div>
                ))}
              </form>
            </div>
          </div>
        </div>
      </FormProvider>
    </div>
  );
};

export default DynamicForm;
