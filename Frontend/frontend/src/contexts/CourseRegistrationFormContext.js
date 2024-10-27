import React, { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";

export function CourseRegistrationFormContext({ children }) {
  const methods = useForm({
    defaultValues: {
      modules: [
        {
          moduleTitle: "",
          nameOfTheUniversity: "",
          credits: "",
        },
      ],
    },
  });

  return <FormProvider {...methods}>{children}</FormProvider>;
}
