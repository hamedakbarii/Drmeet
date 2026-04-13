"use client";

import { z } from "zod";
import { useState } from "react";
import { Checkbox, FormControlLabel } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { getDoctorsSelectList } from "@/modules/doctors/services";
import { editCenterSettings } from "../../../services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";

import { DialogUI } from "@/common/ui/dialogUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";

import { AppointmentType } from "@/constants/enums";
import { CenterSettingsSchema } from "@/constants/schemas";
import { User } from "@/constants/enums";
import {
  AutocompleteCustom,
  ICustomAutoCompleteOptions,
} from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";

interface CenterSettingsProps {
  onClose: () => void;
}

type IForm = z.infer<typeof CenterSettingsSchema>;

export const CenterSettings = ({ onClose }: CenterSettingsProps) => {
  const { userInfo, centerSettings, revalidateCenterSettings } =
    useAppLocalStorageStore((s) => s);

  const { control, handleSubmit } = useForm<IForm>({
    defaultValues: {
      appointmentType:
        centerSettings?.appointmentType || AppointmentType.DrMeet,
      defaultDoctor:
        centerSettings?.defaultDoctorFullName && centerSettings?.defaultDoctorId
          ? {
              label: centerSettings.defaultDoctorFullName,
              value: centerSettings.defaultDoctorId,
            }
          : null,
    },
    resolver: zodResolver(CenterSettingsSchema),
  });

  const [doctorsListOptions, setDoctorsListOptions] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);

  const handleClose = () => {
    onClose();
  };

  const loadCenterDoctors = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    try {
      const data = await getDoctorsSelectList(
        {
          Q: params.searchedValue,
          PageNumber: params.PageNumber,
          PageSize: 1000,
          CenterId : userInfo!.user.personalInfo.customId , 
          status : true
        },
        {
          signal,
        }
      );
      if (!data) return;

      const options = data.list.map((d) => ({
        label: d.fullName,
        value: d.id,
        picture: d.picture?.startsWith("/") ? d.picture : null,
      }));
      setDoctorsListOptions((prev) =>
        params.PageNumber === 1 ? options : [...prev, ...options]
      );

      return data;
    } catch (error) {
      console.log("ERROR_IN_GETTING_CENTER_DOCTORS", error);
    }
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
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
          defaultDoctorFullName: values.defaultDoctor?.label ?? undefined,
          defaultDoctorId: values.defaultDoctor?.value ?? undefined,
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
        <Controller
          control={control}
          name="defaultDoctor"
          render={({ field }) => (
            <AutocompleteCustom
              {...field}
              label="پزشک پیش فرض"
              selectOption={doctorsListOptions}
              onLoadMore={loadCenterDoctors}
            />
          )}
        />

        <div className="col-span-2 absolute bottom-0 right-1/2 translate-x-1/2 bg-white flex items-center justify-center gap-2 py-2 mt-3">
          <ButtonUI
            loading={isPending}
            type="submit"
            color="primary"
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
