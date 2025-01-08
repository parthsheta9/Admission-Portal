import React from "react";

const Pagination = ({
  page,
  totalPages,
  handleFirstPage,
  handleLastPage,
  handlePreviousPage,
  handleNextPage,
  handlePageClick,
}) => {
  return (
    <div
      style={{
        marginTop: "50px",
        textAlign: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <div>
        <button
          className="course-manage-btn border"
          onClick={handleFirstPage}
          disabled={page === 0}
        >
          «
        </button>
        <button
          className="course-manage-btn border"
          onClick={handlePreviousPage}
          disabled={page === 0}
        >
          ‹
        </button>
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            className="course-manage-btn border"
            onClick={() => handlePageClick(index)}
            style={{
              fontWeight: page === index ? "bold" : "normal",
              background: page === index ? "#337AB7" : "#fff",
              color: page === index ? "#fff" : "#337AB7",
            }}
          >
            {index + 1}
          </button>
        ))}
        <button
          className="course-manage-btn border"
          onClick={handleNextPage}
          disabled={page >= totalPages - 1}
        >
          ›
        </button>
        <button
          className="course-manage-btn border"
          onClick={handleLastPage}
          disabled={page >= totalPages - 1}
        >
          »
        </button>
      </div>
    </div>
  );
};

export default Pagination;
