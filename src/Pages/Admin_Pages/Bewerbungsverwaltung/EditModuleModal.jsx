import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useUniversityData } from "../../../contexts/UniversityData";

const EditModuleModal = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  moduleTitle,
  availableSubjects,
  isLastItem,
  showPart1,
  showPart2,
}) => {
  const { register, handleSubmit, reset } = useForm();
  const [saveMode, setSaveMode] = useState("continue");
  const { mappedUniOptions, isLoading: uniLoading } = useUniversityData();

  useEffect(() => {
    if (initialData) {
      reset({ university_id: "", ...initialData });
    }
  }, [initialData, reset]);

  const onSubmit = (data) => {
    onSave(data, saveMode);
  };

  if (!isOpen) return null;

  const isAuflage = initialData?.isNew;

  return (
    <div className="overlay editModulemodal">
      <div
        className="confirmation-dialog"
        style={{ minWidth: "900px", padding: "10px", top: "50%" }}
      >
        <div className="modal-content-header">
          <p
            style={{
              fontSize: "22px",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            
          </p>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div
            className="modal-content-body"
            style={{ display: "flex", flexDirection: "column" }}
          >
            <div
              style={{
                margin: "15px",
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >
              <b>Name:</b>
              <textarea
                defaultValue={initialData.Modulname}
                {...register("Modulname", { required: true })}
                className="dynamic-input-element"
                style={{ height: "150px" }}
              />
            </div>
            <div style={{ margin: "15px" }}>
              <div style={{ marginBottom: "15px" }}>
                <b>Anforderung:</b>
              </div>
              <select defaultValue={initialData?.Subject || ""} {...register("Subject")}>
                {availableSubjects.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <div
              style={{
                margin: "15px",
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >
              {!isAuflage && (
                <div
                  style={{
                    margin: "15px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px",
                  }}
                >
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <input type="checkbox" {...register("accepted")} />
                    <span>Akzeptiert</span>
                  </label>
                </div>
              )}
              {showPart1 && (
                <div
                  style={{
                    margin: "15px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px",
                  }}
                >
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <input type="checkbox" {...register("Part")} />
                    <span>Teilbereich 1</span>
                  </label>
                </div>
              )}

              {showPart2 && (
                <div
                  style={{
                    margin: "15px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px",
                  }}
                >
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <input type="checkbox" {...register("SubPart")} />
                    <span>Teilbereich 2</span>
                  </label>
                </div>
              )}
            </div>

            {isAuflage ? (
              <div>
                <div
                  style={{
                    margin: "15px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px",
                  }}
                >
                  <b>Modulnummer der Uni Göttingen:</b>
                  <input
                    {...register("Modulnummer", { required: true })}
                    className="dynamic-input-element"
                  />
                  <b>Deadline:</b>
                  <input
                    type="date"
                    {...register("deadline", { required: true })}
                    className="dynamic-input-element"
                  />
                </div>
              </div>
            ) : (
              <div
                style={{
                  margin: "15px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "15px",
                }}
              >
                <b>Universität:</b>
                <select
                  {...register("university_id", { required: true })}
                  defaultValue={initialData?.university_id || ""}
                  className="dynamic-input-element"
                  disabled={uniLoading}
                  style={{ height: "50px" }}
                >
                  <option value="">
                    {uniLoading
                      ? "Lade Universitäten…"
                      : "Universität auswählen…"}
                  </option>
                  {mappedUniOptions.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.uni_name || u.name_list?.[0] || u.id}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div
              style={{
                margin: "15px",
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >
              <b>Credits:</b>
              <input
                type="number"
                {...register("Credits")}
                className="dynamic-input-element"
              />
            </div>
            <div style={{ margin: "15px" }}>
              <div style={{ marginBottom: "15px" }}>
                <b>Niveau:</b>
              </div>
              <select
                defaultValue={initialData?.Niveau || ""}
                {...register("Niveau")}
              >
                <option value="">Select subject…</option>
                <option value="Hoch">Hoch</option>
                <option value="Mittel">Mittel</option>
                <option value="Niedrig">Niedrig</option>
              </select>
            </div>
          </div>

          <div
            className="modal-content-footer"
            style={{ display: "flex", justifyContent: "center" }}
          >
            <button
              type="button"
              onClick={onClose}
              className="continue-btn"
              style={{
                marginRight: "10px",
                backgroundColor: "white",
                border: "1px solid grey",
                color: "#333",
                margin: "0px",
                width: "140px",
              }}
            >
              Abbrechen
            </button>
            <button
              type="submit"
              onClick={() => setSaveMode("save")}
              className="continue-btn"
              style={{
                backgroundColor: "#5cb85c",
                color: "white",
                width: "140px",
                marginBottom: "0px",
                marginTop: "0px",
              }}
            >
              Speichern
            </button>
            <button
              type="submit"
              className="continue-btn"
              style={{
                backgroundColor: "#337ab7",
                color: "white",
                margin: "0px",
                width: "270px",
              }}
            >
              {isLastItem ? "Speichern & Schließen" : "Speichern & Weiter"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModuleModal;
