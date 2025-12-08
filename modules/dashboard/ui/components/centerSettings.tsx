"use client";

import { z } from "zod";
import { Checkbox, FormControlLabel } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { editCenterSettings } from "../../services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";

import { DialogUI } from "@/common/ui/dialogUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";

import { AppointmentType } from "@/constants/enums/appointmentType";
import { CenterSettingsSchema } from "@/constants/schemas";
import { User } from "@/constants/enums/user";

interface CenterSettingsProps {
  onClose: () => void;
}

type ICenterSettingsSchema = z.infer<typeof CenterSettingsSchema>;

export const CenterSettings = ({ onClose }: CenterSettingsProps) => {
  const { userInfo, centerSettings, revalidateCenterSettings } =
    useAppLocalStorageStore((s) => s);

  const { control, handleSubmit } = useForm<ICenterSettingsSchema>({
    defaultValues: {
      appointmentType:
        centerSettings?.appointmentType || AppointmentType.DrMeet,
    },
    resolver: zodResolver(CenterSettingsSchema),
  });

  const handleClose = () => {
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: ICenterSettingsSchema, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );

      if (!hasAccess) {
        console.error(message);
        return null;
      }

      const res = await editCenterSettings(
        {
          centerId: userInfo!.user.personalInfo.customId,
          appointmentType: values.appointmentType,
        },
        {
          signal,
        }
      );
      if (!res) return null;

      return res.message;
    },
    async (message) => {
      if (!userInfo) return null;

      await revalidateCenterSettings(userInfo.user.personalInfo.customId);
      toast.success(message);
      handleClose();
    },
    (error) => console.error("ERROR_IN_UPDATING_CENTER_SETTINGS", error)
  );

  return (
    <DialogUI
      open
      onClose={handleClose}
      title="تنظیمات"
      contentClassName="relative !pb-14"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-2 gap-2"
      >
        <Controller
          control={control}
          name="appointmentType"
          render={({ field }) => (
            <FormControlLabel
              disabled={isPending}
              label="استفاده از نوبت دهی پارسیزطب"
              control={
                <Checkbox
                  checked={field.value === AppointmentType.ParsizTeb}
                  onChange={(e, checked) =>
                    field.onChange(
                      checked
                        ? AppointmentType.ParsizTeb
                        : AppointmentType.DrMeet
                    )
                  }
                />
              }
            />
          )}
        />

        <div className="col-span-2 absolute bottom-0 right-1/2 translate-x-1/2 bg-white flex items-center justify-center gap-2 py-2 mt-3">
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
