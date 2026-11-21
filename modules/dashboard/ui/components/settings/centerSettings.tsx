"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { getDoctorsSelectList } from "@/modules/doctors/services";
import { DialogUI } from "@/common/ui/dialogUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";
import LayoutSettingsTab from "./tabs/layoutSettingsTab";
import DoctorSettingsTab from "./tabs/doctorSettingsTab";
import WorkingHour from "./tabs/workingHour/page";

interface CenterSettingsProps {
  onClose: () => void;
}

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
  const { userInfo, centerSettings } = useAppLocalStorageStore((s) => s);

  // console.log("userInfo", userInfo);

  const [activeTab, setActiveTab] = useState(0);
  const tabs = ["پزشک پیش فرض", "تنظیمات چیدمان", "تنظیمات ساعت کاری"];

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

  return (
    <DialogUI
      open
      onClose={handleClose}
      title="تنظیمات مرکز"
      contentClassName="relative !pb-14 min-h-[500px]"
      maxWidth="md"
    >
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      <div className="min-h-[250px]">
        {activeTab === 0 && (
          
          <DoctorSettingsTab
            onClose={onClose}
            centerSettings={centerSettings}
            doctorsListOptions={doctorsListOptions}
            loadCenterDoctors={loadCenterDoctors}
          />
        )}
        {activeTab === 1 && (
          <LayoutSettingsTab
            centerId={userInfo!.user.personalInfo.customId}
            onClose={onClose}
          />
        )}
        {activeTab === 2 && (
          <WorkingHour
            centerId={userInfo!.user.personalInfo.customId}
            onClose={onClose}
          />
        )}
      </div>
    </DialogUI>
  );
};
