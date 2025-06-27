import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

const EditModuleModal = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  moduleTitle,
}) => {
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (initialData) reset(initialData);
  }, [initialData, reset]);

  const onSubmit = (data) => {
    onSave(data);
    onClose();
  };

  if (!isOpen) return null;

  const isAuflage = initialData?.isNew;

  return (
    <div className="overlay">
      <div
        className="confirmation-dialog"
        style={{ minWidth: "900px", padding: "10px", marginTop: "150px" }}
      >
        <div className="modal-content-header">
          <p
            style={{
              fontSize: "22px",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            {moduleTitle} Bearbeiten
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
              <b>Modulname:</b>
              <input
                {...register("Modulname", { required: true })}
                className="dynamic-input-element"
              />
            </div>
            <div
              style={{
                margin: "15px",
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}
            >
              <div
                style={{
                  margin: "15px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "15px",
                }}
              >
                <label
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <input type="checkbox" {...register("Part")} />
                  <span>Teilbereich 1</span>
                </label>
              </div>

              <div
                style={{
                  margin: "15px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "15px",
                }}
              >
                <label
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <input type="checkbox" {...register("SubPart")} />
                  <span>Teilbereich 2</span>
                </label>
              </div>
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
                <input
                  {...register("Universität", { required: true })}
                  className="dynamic-input-element"
                />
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
                {...register("Credits", { required: true })}
                className="dynamic-input-element"
              />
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
              className="continue-btn"
              style={{
                backgroundColor: "#337ab7",
                color: "white",
                margin: "0px",
                width: "140px",
              }}
            >
              Speichern
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModuleModal;
