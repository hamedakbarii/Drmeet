"use client";

import { Checkbox } from "@mui/material";
import {
  GetCenterHomePageSetting,
  UpdateCenterHomePageSetting,
  RemoveCenterHomePageSetting,
} from "../service";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import IcenterSetting from "../service/types";
import { ButtonUI } from "@/common/ui/buttonUI";
import { useForm } from "react-hook-form";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";
import { User } from "@/constants/enums";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

interface LayoutSetting {
  id: string;
  key: keyof IcenterSetting;
  label: string;
  enabled: boolean;
}

interface IProps {
  onClose: any;
  centerId: number;
}

const LayoutSettingsTab = ({ centerId, onClose }: IProps) => {
  const { userInfo, revalidateCenterSettings } = useAppLocalStorageStore(
    (s) => s,
  );

  // states
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState<LayoutSetting[]>([
    {
      id: "center-statistics",
      key: "centerStatisticsIsActive",
      label: "نمایش آمار مرکز",
      enabled: true,
    },
    {
      id: "slider",
      key: "sliderIsActive",
      label: "نمایش اسلایدر",
      enabled: true,
    },
    {
      id: "center-info",
      key: "centerInfoIsActive",
      label: "نمایش درباره مرکز",
      enabled: true,
    },
    {
      id: "doctors",
      key: "doctorsIsActive",
      label: "نمایش پزشکان",
      enabled: true,
    },
    {
      id: "departments",
      key: "departmentIsActive",
      label: "نمایش بخش‌ها",
      enabled: true,
    },
    {
      id: "insurances",
      key: "insuranceIsActive",
      label: "نمایش بیمه‌های پایه",
      enabled: true,
    },
    {
      id: "supplementary",
      key: "supplementaryIsActive",
      label: "نمایش بیمه‌های تکمیلی",
      enabled: true,
    },
    {
      id: "services",
      key: "servicesIsActive",
      label: "نمایش خدمات",
      enabled: true,
    },
    {
      id: "gallery",
      key: "imageGalleryIsActive",
      label: "نمایش گالری تصاویر",
      enabled: true,
    },
    {
      id: "biography",
      key: "biographyIsActive",
      label: "نمایش بیوگرافی",
      enabled: true,
    },
    {
      id: "faq",
      key: "frequentlyQuestionIsActive",
      label: "نمایش سوالات متداول",
      enabled: true,
    },
    {
      id: "location",
      key: "locationIsActive",
      label: "نمایش موقعیت مکانی",
      enabled: true,
    },
    {
      id: "articles",
      key: "articlesIsActive",
      label: "نمایش مقالات",
      enabled: true,
    },
    {
      id: "comments",
      key: "commentsIsActive",
      label: "نمایش نظرات",
      enabled: true,
    },
    {
      id: "social",
      key: "socialIsActive",
      label: "نمایش شبکه‌های اجتماعی",
      enabled: true,
    },
  ]);

  useEffect(() => {
    fetchSettings();
  }, [centerId]);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await GetCenterHomePageSetting({ centerId });

      console.log("--response:", response);

      if (response) {
        setSettings((prev) =>
          prev.map((setting) => ({
            ...setting,
            enabled: response[setting.key] ?? setting.enabled,
          })),
        );
      }
    } catch (error: any) {
      console.error("Error fetching settings:", error);
      toast.error("خطا در دریافت تنظیمات");
    } finally {
      setLoading(false);
    }
  };

  const { control, handleSubmit } = useForm<any>({
    defaultValues: {},
  });

  const { isPending, onSubmit } = useAbortableCall(
    async (values: any, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles,
      );

      if (!hasAccess) {
        console.error(message);
        toast.error("شما دسترسی لازم را ندارید");
        return null;
      }

      const payload = settings.reduce(
        (acc, setting) => ({
          ...acc,
          [setting.key]: setting.enabled,
        }),
        {} as IcenterSetting,
      );

      const res = await UpdateCenterHomePageSetting(centerId, payload);

      if (!res) return null;

      return "تنظیمات نمایش با موفقیت ذخیره شد";
    },
    async (message) => {
      if (!userInfo) return null;

      await revalidateCenterSettings(userInfo.user.personalInfo.customId);
      toast.success(message);
      handleClose();
    },
    (error) => console.error("ERROR_IN_UPDATING_CENTER_SETTINGS", error),
  );

  const handleToggle = (id: string) => {
    setSettings((prev) =>
      prev.map((setting) =>
        setting.id === id ? { ...setting, enabled: !setting.enabled } : setting,
      ),
    );
  };

  const handleClose = () => {
    onClose();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 p-3 rounded-lg">
        <p className="text-sm text-gray-600">
          در این بخش شما می توانید مشخص کنید چه اطلاعاتی در صفحه اختصاصی مرکز
          برای بازدیدکنندگان نمایش داده شود
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {settings.map((setting) => (
          <div key={setting.id} className="flex items-center">
            <Checkbox
              checked={setting.enabled}
              onChange={() => handleToggle(setting.id)}
              size="small"
            />
            <span className="text-sm text-gray-700">{setting.label}</span>
          </div>
        ))}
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
    </div>
  );
};

export default LayoutSettingsTab;
