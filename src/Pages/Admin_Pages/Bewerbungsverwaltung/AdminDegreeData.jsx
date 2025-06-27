import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import DegreeData from "../../User_Pages/ProfileBearbeiten/DegreeData";

const AdminDegreeData = ({ degree, index }) => {
  const adminForm = useForm({ defaultValues: degree }); // ← own state
  return (
    <FormProvider {...adminForm}>
      <DegreeData index={index} isReadOnly={false} /> {/* editable */}
    </FormProvider>
  );
};

export default AdminDegreeData;
