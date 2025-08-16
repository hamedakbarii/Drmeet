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

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { TimePickerUI } from "@/common/ui/timePickerUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useShiftsCtx } from "../../context/shifts";

import { WeekDaysLabel } from "@/constants/enums/weekDays";
import { ShiftActivityStatus } from "@/constants/enums/shiftActivityStatus";
import { AddShiftSchema } from "@/constants/schemas";
import { User } from "@/constants/enums/user";
import { ShiftTypeLabel } from "@/constants/enums/shiftType";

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

export const EditShift = ({ onClose }: AddShiftProps) => {
  const user = useAppLocalStorageStore((s) => s.user);
  const userType = useAppCookieStore((s) => s.userType);
  const {
    states: { selectedShift },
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
      startTime: moment(selectedShift!.startTime, "HH:mm"),
      endTime: moment(selectedShift!.endTime, "HH:mm"),
      meetTime: selectedShift!.meetTime ?? undefined,
      activityStatus: selectedShift!.activityStatus,
      description: selectedShift!.description || "",
    },
    resolver: zodResolver(AddShiftSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const onSubmit = async (values: z.infer<typeof AddShiftSchema>) => {
    try {
      if (!user || userType !== User.Doctor)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Doctor.)"
        );

      if (!selectedShift) return;

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      startTransition(async () => {
        const res = await editDoctorShift(
          {
            shifts: [
              {
                ...values,
                shiftId: selectedShift.shiftId,
                shiftType: selectedShift.shiftType,
                startTime: timeToQueryString(values.startTime, false),
                endTime: timeToQueryString(values.endTime, false),
                description: values.description
                  ? values.description
                  : undefined,
                dayOfWeek: selectedShift.dayOfWeek,
                // TODO: Bind it with actual serviceId
                serviceId: "68a010b7c5001234d7447e4c",
              },
            ],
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

  if (!selectedShift) return null;

  const title = `ویرایش شیفت ${
    ShiftTypeLabel[selectedShift.shiftType]
  } برای روز ${WeekDaysLabel[selectedShift.dayOfWeek]}`;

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
            <div className="w-full !space-y-1">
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
            </div>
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
