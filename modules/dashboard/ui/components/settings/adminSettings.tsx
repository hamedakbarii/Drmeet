"use client";

import { z } from "zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { ErrorMessage } from "@hookform/error-message";
import { Divider } from "@mui/material";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { numberCheck } from "@/lib/numberCheck";
import { AccessControl } from "@/lib/accessControl";
import { editAppSetting } from "@/modules/dashboard/services";
import { numberToSizeLabel } from "@/lib/utils/storage";

import { SubmitButtons } from "@/common/ui/submitButtons";
import { DialogUI } from "@/common/ui/dialogUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { CurrencyTextFieldUI } from "@/common/ui/currencyTextField";
import { AutocompleteMultipleUiKit } from "@/common/ui/autocompleteMultipleUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";

import {
  FileExtention,
  FileUploadType,
  FileUploadTypeLabel,
  FileUploadTypeLength,
  IFileUploadTypeLabel,
} from "@/constants/enums";
import { AdminSettingsSchema } from "@/constants/schemas";
import { User } from "@/constants/enums";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ICONS } from "@/constants/icons";

interface CenterSettingsProps {
  onClose: () => void;
}

const fileExtensionOptions = Object.values(FileExtention).map((ext) => ({
  label: ext.toUpperCase().split(".")[1],
  value: ext.split(".")[1],
}));

const fileUploadTypeOptions = Object.entries(FileUploadType)
  .filter(([, value]) => typeof value === "number")
  .map(([, value]) => ({
    label: FileUploadTypeLabel[value as FileUploadType],
    value,
  })) as ICustomAutoCompleteOptions<IFileUploadTypeLabel, FileUploadType>[];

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
        }),
      );
      setValue("siteSettings.fileUploadSetting", fileUploadSettingArray);
    } else {
      const defaultFileUploadSetting = {
        type: FileUploadType.Banner,
        maximumSize: 0,
        validExtensions: [],
      };
      setValue("siteSettings.fileUploadSetting", [defaultFileUploadSetting]);
    }

    return null;
  });

  const onAddFileUpload = () => {
    const stalelist = getValues("siteSettings.fileUploadSetting");
    const notSelectedType = fileUploadTypeOptions.find(
      (o) => !stalelist.some((item) => item.type === o.value),
    );
    if (!notSelectedType) return;

    const defaultFileUploadSetting = {
      type: notSelectedType.value,
      maximumSize: 0,
      validExtensions: [],
    };

    const newList = [...stalelist, defaultFileUploadSetting];
    setValue("siteSettings.fileUploadSetting", newList);
  };

  const onDeleteFileUpload = (index: number) => {
    const fileUploadSetting = getValues("siteSettings.fileUploadSetting");

    const newArray = fileUploadSetting.filter((_, i) => i !== index);

    setValue("siteSettings.fileUploadSetting", newArray);
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Admin],
        userInfo?.userRoles,
      );

      if (!hasAccess) {
        console.error(message);
        return null;
      }

      const res = await editAppSetting(
        {
          apiVersion: values.siteSettings.apiVersion,
          appVersion: values.siteSettings.appVersion,
          fileUploadSetting: values.siteSettings.fileUploadSetting.map(
            (item) => ({
              ...item,
              maximumSizeFriendlyName: numberToSizeLabel(item.maximumSize),
            }),
          ),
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

      await revalidateAppSettings();
      toast.success(message);
      handleClose();
    },
    (error) => console.error("ERROR_IN_UPDATING_CENTER_SETTINGS", error),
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
      maxWidth="md"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="pb-5 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="!space-y-1 w-full">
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
          <div className="!space-y-1 w-full">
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

        <Divider className="!mt-3">تنظیمات آپلود فایل</Divider>
        <div className="!space-y-3 h-full overflow-y-auto">
          <TooltipUI title="افزودن تنظیمات جدید">
            <ButtonUI
              disabled={fileUploadSettingArray.length === FileUploadTypeLength}
              color="success"
              onClick={onAddFileUpload}
              className="!min-w-fit !mb-4"
            >
              <ICONS.Add className="size-5" />
            </ButtonUI>
          </TooltipUI>
          {fileUploadSettingArray.map((_, index) => (
            <div
              key={index}
              className="w-full flex flex-col sm:flex-row gap-1.5 border border-gray-200 rounded-sm p-1.5"
            >
              <div className="!space-y-1 w-full sm:w-1/4">
                <Controller
                  control={control}
                  name={`siteSettings.fileUploadSetting.${index}.type`}
                  render={({ field }) => (
                    <AutocompleteCustom
                      {...field}
                      fullWidth
                      label="نوع تنظیمات"
                      selectOption={fileUploadTypeOptions}
                      value={
                        fileUploadTypeOptions.find(
                          (o) => o.value === field.value,
                        ) || null
                      }
                      onChange={(o) => field.onChange(o ? o.value : null)}
                    />
                  )}
                />
                <ErrorMessage
                  errors={errors}
                  name={`siteSettings.fileUploadSetting.${index}.type`}
                  render={({ message }) => (
                    <p className="text-rose-500 text-sm mr-1.5">{message}</p>
                  )}
                />{" "}
              </div>
              <div className="!space-y-1 w-full sm:w-1/3">
                <Controller
                  control={control}
                  name={`siteSettings.fileUploadSetting.${index}.maximumSize`}
                  render={({ field }) => (
                    <CurrencyTextFieldUI
                      {...field}
                      label="حجم فایل"
                      unit="کیلوبایت"
                    />
                  )}
                />
                <ErrorMessage
                  errors={errors}
                  name={`siteSettings.fileUploadSetting.${index}.maximumSize`}
                  render={({ message }) => (
                    <p className="text-rose-500 text-sm mr-1.5">{message}</p>
                  )}
                />
              </div>
              <div className="!space-y-1 w-full sm:w-1/2">
                <Controller
                  control={control}
                  name={`siteSettings.fileUploadSetting.${index}.validExtensions`}
                  render={({ field }) => (
                    <AutocompleteMultipleUiKit
                      {...field}
                      fullWidth
                      label="فرمت های قابل قبول"
                      selectOption={fileExtensionOptions}
                      value={
                        fileExtensionOptions.filter((o) =>
                          field.value.includes(o.value),
                        ) || null
                      }
                      onChange={(o) =>
                        field.onChange(o.map((item) => item.value))
                      }
                      limitTags={3}
                    />
                  )}
                />
                <ErrorMessage
                  errors={errors}
                  name={`siteSettings.fileUploadSetting.${index}.validExtensions`}
                  render={({ message }) => (
                    <p className="text-rose-500 text-sm mr-1.5">{message}</p>
                  )}
                />
              </div>

              <TooltipUI title="حذف">
                <ButtonUI
                  color="error"
                  onClick={() => onDeleteFileUpload(index)}
                  className="!min-w-fit !min-h-fit"
                >
                  <ICONS.Remove className="size-5" />
                </ButtonUI>
              </TooltipUI>
            </div>
          ))}
        </div>

        <div className="w-full absolute bottom-0 right-1/2 translate-x-1/2 bg-white flex items-center justify-center gap-2 py-2 mt-3">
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
