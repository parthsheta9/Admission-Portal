import React from "react";
import {
  useForm,
  useFieldArray,
  Controller,
  useFormContext,
} from "react-hook-form";

const CRFModule2 = () => {
  const { control } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    name: "modules",
  });

  return (
    <div style={{ marginTop: "70px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "300px",
          marginBottom: "10px",
          fontWeight: "bold",
          marginRight: "90px",
        }}
      >
        <div>Modules</div>
        <div>University</div>
        <div>ECTS</div>
      </div>
      <div className="line"></div>
      {fields.map((item, index) => (
        <div key={item.id} className="dynamic-input">
          <Controller
            name={`modules[${index}].moduleTitle`}
            control={control}
            render={({ field }) => (
              <input
                {...field}
                className="dynamic-input-element"
                placeholder="Name of the Module"
              />
            )}
          />
          <Controller
            name={`modules[${index}].nameOfTheUniversity`}
            control={control}
            render={({ field }) => (
              <input
                {...field}
                className="dynamic-input-element"
                placeholder="Sonstige"
              />
            )}
          />
          <Controller
            name={`modules[${index}].credits`}
            control={control}
            render={({ field }) => (
              <input
                {...field}
                className="dynamic-input-element"
                placeholder="Number of ECTS"
                type="number"
              />
            )}
          />
          {index < 1 && <button className="dynamic-input-element">-</button>}
          {index > 0 && (
            <button
              type="button"
              className="dynamic-input-element delete-btn"
              onClick={() => remove(index)}
            >
              Delete
            </button>
          )}
        </div>
      ))}
      <div
        className="dynamic-input-btn-container"
        style={{ marginTop: "40px" }}
      >
        <button
          type="button"
          className="dynamic-input-btn"
          onClick={() =>
            append({ moduleTitle: "", nameOfTheUniversity: "", credits: "" })
          }
        >
          Add Module
        </button>
      </div>
    </div>
  );
};

export default CRFModule2;
