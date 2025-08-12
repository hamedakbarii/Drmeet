"use client";

import { useMemo, useTransition } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { z } from "zod";
import { FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";

import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { IGetDoctorByIdResponse } from "../../services/models/IGetDoctorByIdResponse";
import { ReserveAppointmentSchema } from "@/constants/schemas";

interface CenterSelectionProps {
  centers: IGetDoctorByIdResponse["centers"];
  goNext: () => void;
}

export const CenterSelection = ({ centers, goNext }: CenterSelectionProps) => {
  const {
    control,
    formState: { errors },
    watch,
    trigger,
    getFieldState,
    setValue,
  } = useFormContext<z.infer<typeof ReserveAppointmentSchema>>();
  const [isPending, startTransition] = useTransition();

  const handleNext = () => {
    startTransition(async () => {
      await trigger("center");
      await trigger("department");

      const hasError =
        !!getFieldState("center").error || !!getFieldState("department").error;
      if (hasError) return;

      goNext();
    });
  };

  const selectedCenter = watch("center");
  const centerOptions = useMemo(() => {
    return centers.map((c) => ({ label: c.name, value: c.centerId }));
  }, [centers]);
  const departmentOptions = useMemo(() => {
    if (!selectedCenter) return [];

    const selectedCenterObj = centers.find(
      (c) => c.centerId === selectedCenter.value
    );
    if (!selectedCenterObj) return [];

    return selectedCenterObj.departments.map((d) => ({
      label: d.name,
      value: d.id.toString(),
    }));
  }, [centers, selectedCenter]);

  return (
    <div className="space-y-2">
      <Grid>
        <FormLabel htmlFor="center">مرکز</FormLabel>
        <Controller
          control={control}
          name="center"
          render={({ field }) => (
            <AutocompleteCustom
              {...field}
              value={field.value ?? null}
              selectOption={centerOptions}
              onChange={(o) => {
                field.onChange(o);
                if (!o) return setValue("department", { label: "", value: "" });
              }}
              autoFocus
              disabled={isPending}
              placeholder="مرکز مورد نظر را انتخاب کنید"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="center"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>
      <Grid>
        <FormLabel htmlFor="department">بخش</FormLabel>
        <Controller
          control={control}
          name="department"
          render={({ field }) => (
            <AutocompleteCustom
              {...field}
              value={field.value ?? null}
              selectOption={departmentOptions}
              disabled={isPending || !selectedCenter}
              placeholder="بخش مورد نظر را انتخاب کنید"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="department"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>

      <div className="w-full flex items-center justify-end">
        <ButtonUI type="button" color="primary" onClick={handleNext}>
          بعدی
        </ButtonUI>
      </div>
    </div>
  );
};
