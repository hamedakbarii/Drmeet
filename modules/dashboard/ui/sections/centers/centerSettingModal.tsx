"use client";

import { DialogUI } from "@/common/ui/dialogUI";
import { SubmitButtons } from "@/common/ui/submitButtons";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { customAxios, IResBase } from "@/config/interceptor";

import {
  Checkbox,
  FormControlLabel,
  FormGroup,
  CircularProgress,
  Radio,
  RadioGroup,
} from "@mui/material";

import { Controller, useForm } from "react-hook-form";
import { useState, useEffect } from "react";

import { getLoggedInUser } from "@/lib/getLoggedInUser";
import toast from "react-hot-toast";

import { AppointmentType } from "@/constants/enums";
import { getCenterSettings } from "@/modules/dashboard/services";

interface IProps {
  centerId: number;
  onClose: () => void;
  selectedCenter: any;
}

interface IFormInputs {
  appointmentType: AppointmentType;
  isCloud: boolean;
  ipAddress: string;
  secretKey: string;
}

const CenterSettingModal = ({ centerId, onClose, selectedCenter }: IProps) => {
  const [loading, setLoading] = useState(false);
  const [loadingSettings, setLoadingSettings] = useState(true);

  const { handleSubmit, control, reset, watch } = useForm<IFormInputs>({
    defaultValues: {
      appointmentType: AppointmentType.DrMeet,
      isCloud: false,
      ipAddress: "",
      secretKey: "",
    },
  });

  const appointmentType = watch("appointmentType");
  const isCloudValue = watch("isCloud");

  // ثبت تنظیمات
  const onSubmit = async (data: IFormInputs) => {
    try {
      setLoading(true);

      const token = await getLoggedInUser();

      const payload: {
        centerId: number;
        appointmentType: AppointmentType;
        isCloud?: boolean;
        ipAddress?: string;
        secretKey?: string;
      } = {
        centerId,
        appointmentType: data.appointmentType,
      };

      if (data.appointmentType === AppointmentType.ParsizTeb) {
        payload.isCloud = data.isCloud;

        // ارسال SecretKey در هر دو حالت ابری و غیرابری
        payload.secretKey = data.secretKey?.trim() ?? "";

        // IP فقط در حالت غیرابری ارسال می‌شود
        if (!data.isCloud) {
          payload.ipAddress = data.ipAddress?.trim() ?? "";
        }
      }

      // بررسی اطلاعات فرم
      console.log("Form Data:", data);
      console.log("Request Payload:", payload);

      const res = await customAxios.post<IResBase<any>>(
        "Center/Update/UpdateSetting",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token?.token}`,
          },
        },
      );

      toast.success(res.data.message || "تنظیمات با موفقیت ذخیره شد");

      onClose();
    } catch (err: any) {
      console.error("Error updating center settings:", err);

      toast.error(err?.response?.data?.message || "خطا در ذخیره تنظیمات");
    } finally {
      setLoading(false);
    }
  };

  // دریافت تنظیمات مرکز
  useEffect(() => {
    const loadCenterSettings = async () => {
      try {
        setLoadingSettings(true);

        const centerSettings = await getCenterSettings({
          CenterId: centerId,
        });

        if (centerSettings) {
          reset({
            appointmentType:
              centerSettings.appointmentType ?? AppointmentType.DrMeet,

            isCloud: centerSettings.isCloud ?? false,

            ipAddress: centerSettings.ipAddress ?? "",

            // دریافت SecretKey در صورت وجود
            secretKey: centerSettings.secretKey ?? "",
          });
        }
      } catch (error) {
        console.error("Error loading center settings:", error);

        toast.error("خطا در دریافت تنظیمات مرکز");
      } finally {
        setLoadingSettings(false);
      }
    };

    if (centerId) {
      loadCenterSettings();
    }
  }, [centerId, reset]);

  return (
    <DialogUI
      open
      onClose={onClose}
      title={`تنظیمات مرکز ${selectedCenter?.name || ""}`}
      maxWidth="sm"
      fullWidth
    >
      <form
        onSubmit={handleSubmit(onSubmit, (errors) => {
          console.log("Validation Errors:", errors);
        })}
        className="w-full flex flex-col p-2 relative min-h-[350px]"
      >
        {/* نوع نوبت دهی */}
        <Controller
          control={control}
          name="appointmentType"
          render={({ field }) => (
            <FormGroup>
              <RadioGroup
                value={field.value}
                onChange={(e) => {
                  const value = Number(e.target.value) as AppointmentType;

                  field.onChange(value);

                  if (value === AppointmentType.DrMeet) {
                    reset({
                      appointmentType: value,
                      isCloud: false,
                      ipAddress: "",
                      secretKey: "",
                    });
                  }
                }}
              >
                <FormControlLabel
                  value={AppointmentType.DrMeet}
                  control={<Radio />}
                  label="استفاده از نوبت‌دهی دکترمیت"
                  disabled={loading || loadingSettings}
                />

                <FormControlLabel
                  value={AppointmentType.ParsizTeb}
                  control={<Radio />}
                  label="استفاده از نوبت‌دهی پارسیزطب"
                  disabled={loading || loadingSettings}
                />
              </RadioGroup>
            </FormGroup>
          )}
        />

        {/* تنظیمات پارسیزطب */}
        {appointmentType === AppointmentType.ParsizTeb && (
          <>
            {/* وضعیت ابری */}
            <FormGroup>
              <Controller
                control={control}
                name="isCloud"
                render={({ field }) => (
                  <FormControlLabel
                    label="ابری"
                    control={
                      <Checkbox
                        checked={field.value}
                        onChange={(_, checked) => field.onChange(checked)}
                        disabled={loading || loadingSettings}
                        size="medium"
                        color="primary"
                      />
                    }
                  />
                )}
              />
            </FormGroup>

            {/* آدرس IP */}
            {!isCloudValue && (
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  آدرس IP
                </label>

                <Controller
                  control={control}
                  name="ipAddress"
                  render={({ field }) => (
                    <TextFieldUI
                      {...field}
                      value={field.value ?? ""}
                      onChange={field.onChange}
                      size="small"
                      placeholder="مثال: 192.168.1.1"
                      disabled={loading || loadingSettings}
                      fullWidth
                      helperText=""
                    />
                  )}
                />
              </div>
            )}

            {/* Secret Key */}
            <div className="mt-3 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Secret Key
              </label>

              <Controller
                control={control}
                name="secretKey"
                render={({ field }) => (
                  <TextFieldUI
                    name={field.name}
                    value={field.value ?? ""}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    inputRef={field.ref}
                    size="small"
                    placeholder="Secret Key را وارد کنید"
                    disabled={loading || loadingSettings}
                    fullWidth
                    helperText=""
                  />
                )}
              />
            </div>
          </>
        )}

        {/* دکمه ها */}
        <div className="flex justify-center items-center gap-3 mt-auto pt-6">
          <SubmitButtons
            onCancel={onClose}
            disabled={loading || loadingSettings}
          />
        </div>

        {/* لودینگ */}
        {(loading || loadingSettings) && (
          <div className="absolute inset-0 bg-white/50 flex items-center justify-center rounded-lg">
            <CircularProgress size={40} />
          </div>
        )}
      </form>
    </DialogUI>
  );
};

export default CenterSettingModal;
