import React from "react";
import { useForm, FormProvider } from "react-hook-form";

export function FInTaxAccContext({ children }) {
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
