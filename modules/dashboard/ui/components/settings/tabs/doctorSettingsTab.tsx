import { useEffect } from "react";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { User } from "@/constants/enums";
import { CenterSettingsSchema } from "@/constants/schemas";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";

import {
  getCenterDefaultDoctor,
  setCenterDefaultDoctor,
} from "@/modules/dashboard/services";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";

interface IProps {
  doctorsListOptions: any[];
  loadCenterDoctors: any;
  centerSettings: any;
  onClose: () => void;
}

type IForm = z.infer<typeof CenterSettingsSchema>;

const DoctorSettingsTab = ({
  doctorsListOptions,
  loadCenterDoctors,
  onClose,
}: IProps) => {
  const { userInfo, centerSettings, revalidateCenterSettings } =
    useAppLocalStorageStore((s) => s);

  const { control, handleSubmit, setValue } = useForm<IForm>({
    defaultValues: {
      appointmentType: centerSettings?.appointmentType,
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

  // دریافت پزشک پیش‌فرض از سرور
  useEffect(() => {
    let isMounted = true;

    const fetchDefaultDoctor = async () => {
      try {
        const res = await getCenterDefaultDoctor();

        if (!isMounted) return;

        const doctor = res?.data?.value;

        if (
          res?.data?.isSuccess &&
          doctor?.doctorId != null &&
          doctor?.doctorName
        ) {
          setValue(
            "defaultDoctor",
            {
              label: doctor.doctorName,
              value: doctor.doctorId,
            },
            {
              shouldDirty: false,
            },
          );
        } else {
          setValue("defaultDoctor", null, {
            shouldDirty: false,
          });
        }
      } catch (error) {
        console.error("ERROR_IN_GETTING_DEFAULT_DOCTOR:", error);
      }
    };

    fetchDefaultDoctor();

    return () => {
      isMounted = false;
    };
  }, [setValue]);

  const handleClose = () => {
    onClose();
  };

  // ثبت پزشک پیش‌فرض
  const { isPending, onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles,
      );

      if (!hasAccess) {
        toast.error(message || "شما دسترسی لازم را ندارید.");
        return null;
      }

      if (values.defaultDoctor?.value == null) {
        toast.error("لطفاً پزشک پیش‌فرض را انتخاب کنید.");
        return null;
      }

      const res = await setCenterDefaultDoctor(
        Number(values.defaultDoctor.value),
        {
          signal,
        },
      );

      if (!res?.data?.isSuccess) {
        toast.error(res?.data?.messages?.[0] || "ثبت پزشک پیش‌فرض ناموفق بود.");
        return null;
      }

      return res.data.messages?.[0] || "پزشک پیش‌فرض با موفقیت ثبت شد.";
    },

    async (message) => {
      if (!userInfo) return null;

      await revalidateCenterSettings(userInfo.user.personalInfo.customId);

      toast.success(message);
      handleClose();
    },

    (error) => {
      console.error("ERROR_IN_UPDATING_CENTER_SETTINGS:", error);
      toast.error("خطا در ثبت پزشک پیش‌فرض.");
    },
  );

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          control={control}
          name="defaultDoctor"
          render={({ field }) => (
            <AutocompleteCustom
              {...field}
              label="پزشک پیش‌فرض"
              selectOption={doctorsListOptions}
              onLoadMore={loadCenterDoctors}
            />
          )}
        />

        <div className="absolute bottom-2 right-1/2 translate-x-1/2 bg-white flex items-center justify-center gap-2 py-2 pt-5 w-full border-t border-gray-100">
          <ButtonUI
            loading={isPending}
            disabled={isPending}
            type="submit"
            color="primary"
            className="!text-base !px-7 !py-1 bg-primary!"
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
    </div>
  );
};

export default DoctorSettingsTab;
