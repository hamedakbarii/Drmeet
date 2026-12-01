"use client";

import { Checkbox } from "@mui/material";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  GetCenterHomePageSetting,
  UpdateCenterHomePageSetting,
} from "../service";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { ICenterHomePageSetting } from "../service/types";
import { sortCenterHomePageSettings } from "../service/homePageSettings";
import { ButtonUI } from "@/common/ui/buttonUI";
import { useForm } from "react-hook-form";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";
import { User } from "@/constants/enums";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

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
  const [settings, setSettings] = useState<ICenterHomePageSetting[]>([]);

  useEffect(() => {
    fetchSettings();
  }, [centerId]);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await GetCenterHomePageSetting({ centerId });

      if (response) {
        setSettings(sortCenterHomePageSettings(response));
      }
    } catch (error: any) {
      console.error("Error fetching settings:", error);
      toast.error("خطا در دریافت تنظیمات");
    } finally {
      setLoading(false);
    }
  };

  const { handleSubmit } = useForm<any>({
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

      const payload = settings.map((setting, index) => ({
        id: setting.id,
        name: setting.name,
        isActive: setting.isActive,
        displayOrder: index + 1,
      }));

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

  const handleToggle = (id: number) => {
    setSettings((prev) =>
      prev.map((setting) =>
        setting.id === id
          ? { ...setting, isActive: !setting.isActive }
          : setting,
      ),
    );
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    setSettings((prev) => {
      const targetIndex = index + direction;

      if (targetIndex < 0 || targetIndex >= prev.length) return prev;

      const next = [...prev];
      [next[index], next[targetIndex]] = [next[targetIndex], next[index]];

      return next.map((setting, i) => ({
        ...setting,
        displayOrder: i + 1,
      }));
    });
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
    <div className="space-y-4 pb-10">
      <div className="bg-blue-50 p-3 rounded-lg">
        <p className="text-sm text-gray-600">
          در این بخش شما می توانید مشخص کنید چه اطلاعاتی در صفحه اختصاصی مرکز
          برای بازدیدکنندگان نمایش داده شود. ترتیب نمایش بخش ها را نیز با
          دکمه های بالا و پایین تغییر دهید.
        </p>
      </div>

      {settings.length === 0 ? (
        <p className="text-sm text-gray-500 text-center py-8">
          تنظیمی برای نمایش در صفحه اصلی مرکز ثبت نشده است
        </p>
      ) : (
        <div className="space-y-2 max-h-[46vh] overflow-y-auto pl-1">
          {settings.map((setting, index) => (
            <div
              key={setting.id}
              className="flex items-center gap-1 rounded-lg border border-slate-100 bg-white px-2 py-1"
            >
              <span className="w-5 text-center text-xs text-gray-400">
                {index + 1}
              </span>

              <Checkbox
                checked={setting.isActive}
                onChange={() => handleToggle(setting.id)}
                size="small"
              />

              <span className="flex-1 text-sm text-gray-700">
                {setting.name}
              </span>

              <button
                type="button"
                onClick={() => handleMove(index, -1)}
                disabled={index === 0}
                aria-label="انتقال به بالا"
                className="p-1 text-gray-500 rounded hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <ChevronUp size={16} />
              </button>

              <button
                type="button"
                onClick={() => handleMove(index, 1)}
                disabled={index === settings.length - 1}
                aria-label="انتقال به پایین"
                className="p-1 text-gray-500 rounded hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <ChevronDown size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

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
