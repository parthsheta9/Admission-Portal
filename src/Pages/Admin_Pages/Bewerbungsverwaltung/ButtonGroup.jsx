// ButtonGroup.jsx
import React from "react";

const Spinner = ({ color = "#fff" }) => (
  <i className="fas fa-spinner fa-spin fa-lg" style={{ color }} />
);

const ButtonGroup = ({
  document,
  type,
  showViewButton,
  onEdit,
  accepted,
  onDecide,
  disabled = false,
  loading = false,
}) => {
  if (type === "decision") {
    if (accepted === true) {
      return (
        <button
          className="course-manage-btn"
          style={{
            background: "#5cb85c",
            marginRight: "15px",
            opacity: disabled || loading ? 0.6 : 1,
          }}
          onClick={() => !disabled && !loading && onDecide(false)}
          disabled={disabled || loading}
          title="Mark as not accepted"
        >
          {loading ? (
            <Spinner />
          ) : (
            <i
              className="fas fa-check-circle fa-lg"
              style={{ color: "#fff" }}
            />
          )}
        </button>
      );
    }
    if (accepted === false) {
      return (
        <button
          className="course-manage-btn"
          style={{
            background: "#D9534F",
            marginRight: "15px",
            opacity: disabled || loading ? 0.6 : 1,
          }}
          onClick={() => !disabled && !loading && onDecide(true)}
          disabled={disabled || loading}
          title="Mark as accepted"
        >
          {loading ? (
            <Spinner />
          ) : (
            <i className="fas fa-remove fa-lg" style={{ color: "#fff" }} />
          )}
        </button>
      );
    }

    return (
      <div>
        <button
          className="course-manage-btn btn-success"
          style={{
            background: "#fff",
            marginRight: "15px",
            opacity: disabled || loading ? 0.6 : 1,
          }}
          onClick={() => !disabled && !loading && onDecide(true)}
          disabled={disabled || loading}
          title="Accept"
        >
          {loading ? (
            <Spinner color="#337ab7" />
          ) : (
            <i
              className="fas fa-check-circle fa-lg"
              style={{ color: "#337ab7" }}
            />
          )}
        </button>
        <button
          className="course-manage-btn btn-danger"
          style={{
            background: "#fff",
            marginLeft: "15px",
            opacity: disabled || loading ? 0.6 : 1,
          }}
          onClick={() => !disabled && !loading && onDecide(false)}
          disabled={disabled || loading}
          title="Reject"
        >
          {loading ? (
            <Spinner color="#337ab7" />
          ) : (
            <i className="fas fa-remove fa-lg" style={{ color: "#337ab7" }} />
          )}
        </button>
      </div>
    );
  }

  // default edit/view group
  return (
    <>
      <button
        className="course-manage-btn btn-warning"
        style={{ background: "#337AB7", marginRight: "10px" }}
        onClick={onEdit}
        disabled={disabled || loading}
      >
        {loading ? (
          <Spinner />
        ) : (
          <i className="fas fa-pencil-alt fa-lg" style={{ color: "#fff" }} />
        )}
      </button>
      {showViewButton && (
        <button
          className="course-manage-btn btn-info"
          style={{ background: "#5bc0de" }}
          onClick={() => console.log(`Show clicked for ${document}`)}
          disabled={disabled || loading}
        >
          {loading ? (
            <Spinner />
          ) : (
            <i className="fas fa-eye fa-lg" style={{ color: "#fff" }} />
          )}
        </button>
      )}
    </>
  );
};

export default ButtonGroup;
