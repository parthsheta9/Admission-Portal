import React, { useState } from "react";
import RegForm from "./RegForm";
import Module7 from "./Module7";
import Module8 from "./Module8";

const Form = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [formData, setFormData] = useState({});

  const handlePageChange = (data, nextPage) => {
    setFormData((prevData) => ({ ...prevData, ...data }));
    setCurrentPage(nextPage);
  };

  const handleSubmit = (data) => {
    console.log("Submitting data to backend:", data);
  };

  return (
    <div>
      {currentPage === 1 && (
        <RegForm onNext={(data) => handlePageChange(data, 2)} />
      )}
      {currentPage === 2 && (
        <Module7 data={formData} onNext={(data) => handlePageChange(data, 3)} />
      )}
      {currentPage === 3 && <Module8 data={formData} onSubmit={handleSubmit} />}
    </div>
  );
};

export default Form;
