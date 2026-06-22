"use client";

import { z } from "zod";
import { useState } from "react";
import { Checkbox, FormControlLabel } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { cn } from "@/lib/cn";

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
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";
import LayoutSettingsTab from "./tabs/layoutSettingsTab";
import DoctorSettingsTab from "./tabs/doctorSettingsTab";

interface CenterSettingsProps {
  onClose: () => void;
}

type IForm = z.infer<typeof CenterSettingsSchema>;

const Tabs = ({
  tabs,
  activeTab,
  onChange,
}: {
  tabs: string[];
  activeTab: number;
  onChange: (index: number) => void;
}) => {
  return (
    <div className="flex border-b border-gray-200 mb-6">
      {tabs.map((tab, index) => (
        <button
          key={index}
          type="button"
          onClick={() => onChange(index)}
          className={cn(
            "px-4 py-2 text-sm font-medium transition-all duration-200 border-b-2",
            activeTab === index
              ? "border-blue-500 text-blue-600"
              : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300",
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export const CenterSettings = ({ onClose }: CenterSettingsProps) => {
  const { userInfo, centerSettings, revalidateCenterSettings } =
    useAppLocalStorageStore((s) => s);

  const [activeTab, setActiveTab] = useState(0);
  const tabs = ["پزشک پیش فرض", "تنظیمات چیدمان"];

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
    signal?: AbortSignal,
  ) => {
    try {
      const data = await getDoctorsSelectList(
        {
          Q: params.searchedValue,
          PageNumber: params.PageNumber,
          PageSize: 1000,
          CenterId: userInfo!.user.personalInfo.customId,
          status: true,
        },
        {
          signal,
        },
      );
      if (!data) return;

      const options = data.list.map((d) => ({
        label: d.fullName,
        value: d.id,
        picture: d.picture?.startsWith("/") ? d.picture : null,
      }));
      setDoctorsListOptions((prev) =>
        params.PageNumber === 1 ? options : [...prev, ...options],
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
        userInfo?.userRoles,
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
        },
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
    (error) => console.error("ERROR_IN_UPDATING_CENTER_SETTINGS", error),
  );

  return (
    <DialogUI
      open
      onClose={handleClose}
      title="تنظیمات مرکز"
      contentClassName="relative !pb-14 min-h-[500px]"
      maxWidth="md"
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

        <div className="min-h-[250px]">
          {activeTab === 0 && (
            <DoctorSettingsTab
              control={control}
              isPending={isPending}
              doctorsListOptions={doctorsListOptions}
              loadCenterDoctors={loadCenterDoctors}
            />
          )}

          {activeTab === 1 && <LayoutSettingsTab />}
        </div>

        <div className="absolute bottom-2 right-1/2 translate-x-1/2 bg-white flex items-center justify-center gap-2 py-2 pt-5 w-full border-t border-gray-100">
          <ButtonUI
            loading={isPending}
            type="submit"
            color="primary"
            className="!text-base !px-7 !py-1 bg-primary!"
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
