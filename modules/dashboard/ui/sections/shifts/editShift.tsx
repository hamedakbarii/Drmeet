import { useEffect, useRef, useTransition } from "react";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import moment from "moment";
import toast from "react-hot-toast";
import { ErrorMessage } from "@hookform/error-message";

import { timeToQueryString } from "@/lib/timeToQueryString";
import { numberCheck } from "@/lib/numberCheck";
import { editDoctorShift } from "@/modules/dashboard/services";

import { TimePickerUI } from "@/common/ui/timePickerUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useShiftsCtx } from "../../context/shifts";

import { WeekDaysLabel } from "@/constants/enums/weekDays";
import { ShiftType } from "@/constants/enums/shiftType";
import { ShiftActivityStatus } from "@/constants/enums/shiftActivityStatus";
import { AddShiftSchema } from "@/constants/schemas";

interface AddShiftProps {
  onClose: () => void;
}

const shiftActivityStatusOptions = [
  {
    label: "فعال",
    value: ShiftActivityStatus.Active.toString(),
  },
  {
    label: "غیرفعال",
    value: ShiftActivityStatus.NotActive.toString(),
  },
];

const shiftTypeOptions = [
  {
    label: "صبح",
    value: ShiftType.Morning.toString(),
  },
  {
    label: "بعد از ظهر",
    value: ShiftType.Afternoon.toString(),
  },
];

export const EditShift = ({ onClose }: AddShiftProps) => {
  const {
    states: { selectedDay },
    handlers: { getShifts },
  } = useShiftsCtx();
  const abortControllerRef = useRef<AbortController | null>(null);
  const [isPending, startTransition] = useTransition();

  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddShiftSchema>>({
    defaultValues: {
      startTime: moment(selectedDay!.startTime, "HH:mm"),
      endTime: moment(selectedDay!.endTime, "HH:mm"),
      meetTime: selectedDay!.meetTime ?? undefined,
      activityStatus: selectedDay!.activityStatus,
      shiftType: selectedDay!.shiftType,
      description: selectedDay!.description || "",
    },
    resolver: zodResolver(AddShiftSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const onSubmit = async (values: z.infer<typeof AddShiftSchema>) => {
    try {
      if (!selectedDay) return;

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      startTransition(async () => {
        const res = await editDoctorShift(
          {
            ...values,
            shiftId: selectedDay.shiftId,
            doctorId: "ed59de3d-bdc4-44c3-b936-d95b81f76c11",
            startTime: timeToQueryString(values.startTime, false),
            endTime: timeToQueryString(values.endTime, false),
            description: values.description ? values.description : undefined,
            dayOfWeek: selectedDay.dayOfWeek,
          },
          {
            signal: controller.signal,
          }
        );
        if (!res) return;

        const { message } = res;
        toast.success(message);
        getShifts();
        handleClose();
      });
    } catch (error) {
      console.log("ERROR_IN_SUBMITTING_ADD_DOCTOR_SHIFT", error);
    }
  };

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  if (!selectedDay) return null;

  const title = `ویرایش شیفت برای روز ${WeekDaysLabel[selectedDay.dayOfWeek]}`;

  return (
    <DialogUI open title={title} onClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-10 p-3">
        <div className="space-y-3">
          <div className="flex flex-row items-center justify-center gap-2">
            <Controller
              control={control}
              name="startTime"
              render={({ field }) => (
                <TimePickerUI
                  {...field}
                  disabled={isPending}
                  fullWidth
                  label="زمان شروع"
                  required
                />
              )}
            />
            <Controller
              control={control}
              name="endTime"
              render={({ field }) => (
                <TimePickerUI
                  {...field}
                  disabled={isPending}
                  fullWidth
                  label="زمان پایان"
                  required
                />
              )}
            />
          </div>
          <div className="flex flex-row items-center justify-center gap-2">
            <div className="w-full !space-y-1">
              <Controller
                control={control}
                name="meetTime"
                render={({ field }) => (
                  <TextFieldUI
                    {...field}
                    disabled={isPending}
                    label="زمان ویزیت"
                    onChange={(v) => numberCheck(v, (v) => field.onChange(+v))}
                    required
                  />
                )}
              />
              <ErrorMessage
                errors={errors}
                name="meetTime"
                render={({ message }) => (
                  <p className="text-rose-500 text-sm">{message}</p>
                )}
              />
            </div>
          </div>
          <div className="flex flex-row items-center justify-center gap-2">
            <Controller
              control={control}
              name="activityStatus"
              render={({ field }) => (
                <AutocompleteCustom
                  {...field}
                  disabled={isPending}
                  requierd
                  fullWidth
                  selectOption={shiftActivityStatusOptions}
                  value={
                    shiftActivityStatusOptions.find(
                      (o) => o.value === field.value.toString()
                    ) || null
                  }
                  onChange={(o) => {
                    if (!o)
                      return field.onChange(ShiftActivityStatus.NotActive);

                    return field.onChange(+o.value as ShiftActivityStatus);
                  }}
                  label="وضعیت"
                  required
                />
              )}
            />
            <Controller
              control={control}
              name="shiftType"
              render={({ field }) => (
                <AutocompleteCustom
                  {...field}
                  disabled={isPending}
                  requierd
                  fullWidth
                  selectOption={shiftTypeOptions}
                  value={
                    shiftTypeOptions.find(
                      (o) => o.value === field.value.toString()
                    ) || null
                  }
                  onChange={(o) => {
                    if (!o) return field.onChange(ShiftType.Morning);

                    return field.onChange(+o.value as ShiftType);
                  }}
                  label="زمان شیفت"
                  required
                />
              )}
            />
          </div>
          <div className="flex flex-1">
            <Controller
              control={control}
              name="description"
              render={({ field }) => (
                <TextFieldUI {...field} disabled={isPending} label="توضیحات" />
              )}
            />
          </div>
        </div>

        <div className="flex flex-1 justify-center items-center gap-2">
          <ButtonUI
            loading={isPending}
            type="submit"
            color="secondary"
            className="!text-base !px-7 !py-1"
            onClick={handleSubmit(onSubmit)}
          >
            ثبت
          </ButtonUI>
          <ButtonUI
            disabled={isPending}
            color="error"
            onClick={handleClose}
            className="!text-base !px-7 !py-1"
          >
            لغو
          </ButtonUI>
        </div>
      </form>
    </DialogUI>
  );
};
