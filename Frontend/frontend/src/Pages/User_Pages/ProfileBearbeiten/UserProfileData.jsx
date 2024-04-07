import React from "react";
import PersonalData from "./PersonalData";
import DegreeData from "./DegreeData";
import CertificateData from "./CertificateData";
import { useForm, FormProvider } from "react-hook-form";
import "./ProfileBearbeiten.css";
import Logo from "../../../components/Logo/Logo";

let render_count = 0;

const UserProfileData = () => {
  render_count++;
  const methods = useForm();

  const { register, setError, clearErrors, getValues } = methods;

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div>
      <Logo />
      <div className="header-text">
        <h3 className="info-text">
          PROCESSING OF THE APPLICANT PROFILE FOR MASTER'S PROGRAMS OF THE
          FACULTY OF ECONOMIC SCIENCES OF THE GEORG-AUGUST-UNIVERSITY OF
          GÖTTINGEN
        </h3>
      </div>

      <h1>render_count:{render_count}</h1>
      <FormProvider {...methods}>
        <div className="form-container">
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            <PersonalData />
            <DegreeData />
            <CertificateData />

            <button
              style={{ marginRight: "20px" }}
              type="submit"
              className="save-btn"
            >
              Save
            </button>
          </form>
        </div>
      </FormProvider>
    </div>
  );
};

export default UserProfileData;
