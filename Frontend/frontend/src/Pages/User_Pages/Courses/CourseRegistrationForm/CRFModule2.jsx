import React from "react";
import { useFormContext, useFieldArray, Controller } from "react-hook-form";

const CRFModule2 = ({ name }) => {
  const { control } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name,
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
        <div className="dynamic-input" key={item.id}>
          <Controller
            name={`${name}.${index}.moduleTitle`}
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
            name={`${name}.${index}.nameOfTheUniversity`}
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
            name={`${name}.${index}.credits`}
            control={control}
            render={({ field }) => (
              <input
                {...field}
                type="number"
                className="dynamic-input-element"
                placeholder="Number of ECTS"
              />
            )}
          />
          {index === 0 ? (
            <button type="button" className="dynamic-input-element" disabled>
              -
            </button>
          ) : (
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
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <button
          type="button"
          className="dynamic-input-btn"
          onClick={() =>
            append({ moduleTitle: "", nameOfTheUniversity: "", credits: "" })
          }
          style={{ marginTop: "40px" }}
        >
          Add Module
        </button>
      </div>
    </div>
  );
};

export default CRFModule2;
