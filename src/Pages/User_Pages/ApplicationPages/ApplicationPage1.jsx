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
