import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import PersonalData from "../../User_Pages/ProfileBearbeiten/PersonalData";
import "../../User_Pages/ProfileBearbeiten/ProfileBearbeiten.css";
import UniData from "../../User_Pages/ProfileBearbeiten/UniData";
import APDModule1 from "./APDModule1";
import APDModule2 from "./APDModule2";

const AdminPersonalData = () => {
  const methods = useForm(); // Correct variable name
  const { register } = methods; // Accessing register from methods

  return (
    <div>
      <FormProvider {...methods}>
        <form
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
          onSubmit={methods.handleSubmit((data) => console.log(data))}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "40px",
              width: "1300px",
            }}
          >
            <PersonalData
              isReadOnly={true}
              sec_heading={"1st  Personal Information"}
            />
            <div
              className="form-group"
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: "83px",
              }}
            >
              <APDModule1 />
            </div>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "40px",
              width: "1300px",
            }}
          >
            <div style={{ width: "973.88px" }}>
              <UniData
                sec_heading={
                  "2nd  degree on the basis of which the application is made"
                }
                isReadOnly={true}
              />
            </div>

            <div
              className="form-group"
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: "83px",
                width: "286.13px",
              }}
            >
              <APDModule2 />
            </div>
          </div>
          <div
            className="form-group"
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: "83px",
              width: "286.13px",
            }}
          >
            <div>
              <b>final grade:</b>
            </div>
            <div></div>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default AdminPersonalData;
