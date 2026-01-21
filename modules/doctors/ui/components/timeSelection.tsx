import { useEffect, useMemo, useState, useTransition } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { z } from "zod";
import { FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";

import { getDoctorAvailableAppointments } from "../../services";
import { ToShamsiDate } from "@/lib/dateTimeHelper";

import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { AutocompleteMultipleUiKit } from "@/common/ui/autocompleteMultipleUI";

import { ReserveAppointmentSchema } from "@/constants/schemas";
import { IGetAvailableAppointmentsResponse } from "../../services/models/IGetAvailableAppointmentsResponse";

interface TimeSelectionProps {
  doctorId: number;
  goPrevious: () => void;
  goNext: () => void;
}

export const TimeSelection = ({
  doctorId,
  goNext,
  goPrevious,
}: TimeSelectionProps) => {
  const {
    control,
    formState: { errors },
    watch,
    trigger,
    getValues,
    getFieldState,
    setValue,
  } = useFormContext<z.infer<typeof ReserveAppointmentSchema>>();
  const [isPending, startTransition] = useTransition();

  const [isLoading, setIsLoading] = useState(false);
  const [doctorAppointments, setDoctorAppointments] = useState<
    IGetAvailableAppointmentsResponse[] | null
  >(null);

  const getAppointments = async () => {
    try {
      setIsLoading(true);

      const { center, department } = getValues();

      if (!center || !department) return;

      const res = await getDoctorAvailableAppointments({
        doctorId: doctorId,
        centerId: +center.value,
        departmentId: +department.value,
      });
      if (!res) return;

      const { data } = res;
      setDoctorAppointments(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_DOCTOR_AVAILABLE_APPOINTMENTS", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = () => {
    startTransition(async () => {
      await trigger("date");
      await trigger("times");

      const hasError =
        !!getFieldState("date").error || !!getFieldState("times").error;
      if (hasError) return;

      goNext();
    });
  };

  const handlePrev = () => {
    setValue("date", { label: "", value: "" });
    setValue("times", []);

    goPrevious();
  };

  const selectedCenter = watch("center");
  const selectedDepartment = watch("department");
  const selectedDate = watch("date");

  const dateOptions = useMemo(() => {
    if (!doctorAppointments) return [];

    return doctorAppointments.map((a) => ({
      label: `${ToShamsiDate(a.date)} - ${a.dayName}`,
      value: a.id.toString(),
    }));
  }, [doctorAppointments]);
  const timeOptions = useMemo(() => {
    if (!selectedDate || !doctorAppointments) return [];

    const selcetedDateAppointment = doctorAppointments.find(
      (a) => a.id.toString() === selectedDate.value
    );
    if (!selcetedDateAppointment) return [];

    return selcetedDateAppointment.freeTimes.map((f) => {
      const [hour, minute, seconds] = f.time.split(":");

      return {
        label: `${(+hour).toLocaleString("fa-IR")}:${(+minute).toLocaleString(
          "fa-IR"
        )}:${(+seconds).toLocaleString("fa-IR")}`,
        value: f.id.toString(),
      };
    });
  }, [doctorAppointments, selectedDate]);

  useEffect(() => {
    getAppointments();
  }, [selectedDepartment]);

  return (
    <div className="space-y-2">
      <Grid>
        <FormLabel htmlFor="date">تاریخ</FormLabel>
        <Controller
          control={control}
          name="date"
          render={({ field }) => (
            <AutocompleteCustom
              {...field}
              value={field.value ?? null}
              onChange={(o) => {
                field.onChange(o);
                if (!o) return setValue("times", []);
              }}
              selectOption={dateOptions}
              disabled={isPending || !selectedCenter || isLoading}
              placeholder="تاریخ مورد نظر را انتخاب کنید"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="date"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </Grid>
      <Grid>
        <FormLabel htmlFor="times">زمان</FormLabel>
        <Controller
          control={control}
          name="times"
          render={({ field }) => (
            <AutocompleteMultipleUiKit
              {...field}
              value={field.value ?? []}
              selectOption={timeOptions}
              disabled={isPending || !selectedDate || isLoading}
              placeholder="زمان مورد نظر را انتخاب کنید"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="times"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </Grid>

      <div className="w-full flex items-center justify-end gap-2">
        <ButtonUI
          type="button"
          disabled={isLoading}
          color="primary"
          onClick={handlePrev}
        >
          برگشت
        </ButtonUI>
        <ButtonUI
          type="button"
          disabled={isLoading}
          color="primary"
          onClick={handleNext}
        >
          بعدی
        </ButtonUI>
      </div>
    </div>
  );
};
