import { useParams } from "next/navigation";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import moment from "moment";
import toast from "react-hot-toast";
import { ErrorMessage } from "@hookform/error-message";

import { timeToQueryString } from "@/lib/timeToQueryString";
import { createDoctorShift } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { CurrencyTextFieldUI } from "@/common/ui/currencyTextField";
import { TimePickerUI } from "@/common/ui/timePickerUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useCenterDoctorShiftsCtx } from "../../context/shifts";

import { WeekDaysLabel } from "@/constants/enums/weekDays";
import { ShiftType, ShiftTypeLabel } from "@/constants/enums/shiftType";
import { ShiftActivityStatus } from "@/constants/enums/shiftActivityStatus";
import { AddShiftSchema } from "@/constants/schemas";
import { User } from "@/constants/enums/user";

interface AddCenterDoctorShiftProps {
  onClose: () => void;
}

const defaultValues = {
  startTime: moment(new Date()),
  endTime: moment(new Date()),
  meetTime: 0,
  description: "",
  activityStatus: ShiftActivityStatus.Active,
  shiftType: ShiftType.Afternoon,
};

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

export const AddCenterDoctorShift = ({
  onClose,
}: AddCenterDoctorShiftProps) => {
  const params = useParams<{ doctorId: string }>();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { selectedShift },
    handlers: { getShifts },
  } = useCenterDoctorShiftsCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddShiftSchema>>({
    defaultValues,
    resolver: zodResolver(AddShiftSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddShiftSchema>, { signal }) => {
      if (
        !workPlace ||
        !workPlace.centerId ||
        !workPlace.departmentId ||
        !userInfo ||
        !userInfo.userRoles.includes(User.Center)
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      if (!selectedShift) return;

      const { centerId, departmentId } = workPlace;

      const res = await createDoctorShift(
        {
          ...values,
          centerId,
          doctorId: +params.doctorId,
          departmantId: departmentId,
          shiftType: selectedShift.shiftType,
          description: values.description ? values.description : undefined,
          dayOfWeek: selectedShift.dayOfWeek,
          startTime: timeToQueryString(values.startTime, false),
          endTime: timeToQueryString(values.endTime, false),
        },
        {
          signal,
        }
      );
      if (!res) return;

      const { message } = res;

      return message;
    },
    async (message) => {
      if (typeof message === "string") toast.success(message);

      await getShifts();
      handleClose();
    },
    (error) => console.log("ERROR_IN_SUBMITTING_ADD_DOCTOR_SHIFT", error)
  );

  if (!selectedShift) return null;

  const title = `افزودن شیفت ${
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
                  <CurrencyTextFieldUI
                    {...field}
                    disabled={isPending}
                    label="زمان ویزیت"
                    unit="دقیقه"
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
                    label="وضعیت"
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
