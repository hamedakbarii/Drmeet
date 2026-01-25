"use client";

import { z } from "zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { ErrorMessage } from "@hookform/error-message";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { numberCheck } from "@/lib/numberCheck";
import { AccessControl } from "@/lib/accessControl";

import { SubmitButtons } from "@/common/ui/submitButtons";
import { DialogUI } from "@/common/ui/dialogUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { TextFieldUI } from "@/common/ui/textFieldUI";

import {
  FileExtensionIconPath,
  FileExtention,
  FileUploadType,
  FileUploadTypeLabel,
  IFileUploadTypeLabel,
} from "@/constants/enums";
import { AdminSettingsSchema } from "@/constants/schemas";
import { User } from "@/constants/enums";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

interface CenterSettingsProps {
  onClose: () => void;
}

const FileExtensionOptions = Object.values(FileExtention).map((ext) => ({
  label: ext,
  value: ext,
  picture: FileExtensionIconPath[ext],
}));

const FileUploadTypeOptions = Object.entries(FileUploadType)
  .filter(([, value]) => typeof value === "number")
  .map(([, value]) => ({
    label: FileUploadTypeLabel[value as FileUploadType],
    value,
  })) as ICustomAutoCompleteOptions<IFileUploadTypeLabel, FileUploadType>[];

const defaultFileUploadSetting = {
  type: FileUploadType.Banner,
  maximumSize: 0,
  validExtensions: [],
};

type IForm = z.infer<typeof AdminSettingsSchema>;

export const AdminSettings = ({ onClose }: CenterSettingsProps) => {
  const { userInfo, appSetting, revalidateAppSettings } =
    useAppLocalStorageStore((s) => s);

  const {
    control,
    formState: { errors },
    setValue,
    getValues,
    watch,
    handleSubmit,
  } = useForm<IForm>({
    defaultValues: {
      siteSettings: {
        apiVersion: "",
        appVersion: "",
        fileUploadSetting: [],
      },
    },
    resolver: zodResolver(AdminSettingsSchema),
  });

  const handleClose = () => {
    onClose();
  };

  const { onSubmit: initForm } = useAbortableCall<null>(async ({ signal }) => {
    if (!appSetting) {
      await revalidateAppSettings({
        signal,
      });

      return null;
    }
    const { apiVersion, appVersion, fileUploadSetting } = appSetting;

    setValue("siteSettings.apiVersion", apiVersion);
    setValue("siteSettings.appVersion", appVersion);
    if (fileUploadSetting) {
      const fileUploadSettingArray = Object.values(fileUploadSetting).map(
        (s) => ({
          type: s.type,
          maximumSize: s.maximumSize,
          validExtensions: s.validExtensions,
        })
      );
      setValue("siteSettings.fileUploadSetting", fileUploadSettingArray);
    } else
      setValue("siteSettings.fileUploadSetting", [defaultFileUploadSetting]);

    return null;
  });

  const onAddFileUpload = () => {
    // const ;
  };

  const onDeleteFileUpload = (index: number) => {
    const fileUploadSetting = getValues("siteSettings.fileUploadSetting");

    const newArray = fileUploadSetting.filter((_, i) => i !== index);

    setValue("siteSettings.fileUploadSetting", newArray);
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

      // const res = await editCenterSettings(
      //   {
      //     centerId: userInfo!.user.personalInfo.customId,
      //     appointmentType: values.appointmentType,
      //   },
      //   {
      //     signal,
      //   }
      // );
      // if (!res) return null;

      // return res.message;
    },
    async (message) => {
      if (!userInfo) return null;

      await revalidateAppSettings();
      toast.success(message);
      handleClose();
    },
    (error) => console.error("ERROR_IN_UPDATING_CENTER_SETTINGS", error)
  );

  useEffect(() => {
    initForm();
  }, [appSetting]);

  const fileUploadSettingArray = watch("siteSettings.fileUploadSetting");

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
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <div className="!space-y-1">
            <Controller
              control={control}
              name="siteSettings.appVersion"
              render={({ field }) => (
                <TextFieldUI
                  {...field}
                  label="ورژن نرم افزار"
                  onChange={(v) => numberCheck(v, field.onChange, true)}
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="siteSettings.appVersion"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>
          <div className="!space-y-1">
            <Controller
              control={control}
              name="siteSettings.apiVersion"
              render={({ field }) => (
                <TextFieldUI
                  {...field}
                  label="ورژن API"
                  onChange={(v) => numberCheck(v, field.onChange, true)}
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="siteSettings.apiVersion"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>
        </div>

        {fileUploadSettingArray.map((item, index) => (
          <div
            key={item.type}
            className="flex flex-col sm:flex-row gap-1.5 border border-gray-200 rounded-sm p-1.5"
          >
            <div className="!space-y-1"></div>
          </div>
        ))}

        <div className="col-span-2 absolute bottom-0 right-1/2 translate-x-1/2 bg-white flex items-center justify-center gap-2 py-2 mt-3">
          <SubmitButtons
            loading={isPending}
            disabled={isPending}
            onCancel={handleClose}
          />
        </div>
      </form>
    </DialogUI>
  );
};
