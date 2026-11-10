import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { AppointmentType, User } from "@/constants/enums";
import { CenterSettingsSchema } from "@/constants/schemas";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";
import { editCenterSettings } from "@/modules/dashboard/services";
import { zodResolver } from "@hookform/resolvers/zod";
// import { Checkbox, FormControlLabel } from "@mui/material";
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

  const handleClose = () => {
    onClose();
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
          isCloud: true,
          ipAddress: "string",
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
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* <Controller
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
                        : AppointmentType.DrMeet,
                    )
                  }
                />
              }
            />
          )}
        /> */}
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
    </div>
  );
};

export default DoctorSettingsTab;
