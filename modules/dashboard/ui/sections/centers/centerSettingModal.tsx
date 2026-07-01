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

interface IProps {
  centerId: number;
  onClose: () => void;
  selectedCenter: any;
}

interface IFormInputs {
  appointmentType: AppointmentType;
  isCloud: boolean;
  ipAddress: string;
}

const CenterSettingModal = ({ centerId, onClose, selectedCenter }: IProps) => {
  const [loading, setLoading] = useState<boolean>(false);

  const { handleSubmit, control, reset, watch } = useForm<IFormInputs>({
    defaultValues: {
      appointmentType: AppointmentType.DrMeet,
      isCloud: false,
      ipAddress: "",
    },
  });

  const appointmentType = watch("appointmentType");
  const isCloudValue = watch("isCloud");

  const onSubmit = async (data: IFormInputs) => {
    setLoading(true);

    const token = await getLoggedInUser();

    try {
      const payload: any = {
        centerId: centerId,
        appointmentType: data.appointmentType,
      };

      if (data.appointmentType === AppointmentType.ParsizTeb) {
        if (data.isCloud) {
          payload.isCloud = data.isCloud;
        } else if (!data.isCloud) {
          payload.isCloud = data.isCloud;
          payload.ipAddress = data.ipAddress;
        }
      }

      const res = await customAxios.post<IResBase<any>>(
        "Center/Update/UpdateSetting",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token?.token}`,
          },
        },
      );

      onClose();
      toast.success(res.data.message);
    } catch (err: any) {
      console.error("Error updating center settings:", err);
      toast.error(err?.response?.data?.message || "خطا در ذخیره تنظیمات");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await customAxios.get<IResBase<any>>(
          `/Center/GetSetting?CenterId=${centerId}`,
        );

        if (data.data) {
          reset({
            appointmentType:
              data.data.appointmentType || AppointmentType.DrMeet,
            isCloud: data.data.isCloud || false,
            ipAddress: data.data.ipAddress ?? "",
          });
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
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
        onSubmit={handleSubmit(onSubmit)}
        className="w-full flex flex-col gap-6 p-2 relative h-[350px]"
      >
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
                    });
                  }
                }}
              >
                <FormControlLabel
                  value={AppointmentType.DrMeet}
                  control={<Radio />}
                  label="استفاده از نوبت دهی دکترمیت"
                  disabled={loading}
                />
                <FormControlLabel
                  value={AppointmentType.ParsizTeb}
                  control={<Radio />}
                  label="استفاده از نوبت دهی پارسیزطب"
                  disabled={loading}
                />
              </RadioGroup>
            </FormGroup>
          )}
        />

        {appointmentType === AppointmentType.ParsizTeb && (
          <FormGroup>
            <Controller
              control={control}
              name="isCloud"
              render={({ field }) => (
                <FormControlLabel
                  label="ابری"
                  control={
                    <Checkbox
                      {...field}
                      size="medium"
                      color="primary"
                      checked={field.value}
                      onChange={(_, checked) => field.onChange(checked)}
                      disabled={loading}
                    />
                  }
                />
              )}
            />
          </FormGroup>
        )}

        {/* فیلد IP - فقط در حالت پارسیزطب و غیرابری نمایش داده میشود */}
        {appointmentType === AppointmentType.ParsizTeb && !isCloudValue && (
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">آدرس IP</label>
            <Controller
              control={control}
              name="ipAddress"
              render={({ field }) => (
                <TextFieldUI
                  {...field}
                  size="small"
                  placeholder="مثال: 192.168.1.1"
                  disabled={loading}
                  fullWidth
                  helperText="آدرس IP مرکز را وارد کنید"
                />
              )}
            />
          </div>
        )}

        <div className="flex justify-center items-center gap-3 mt-4 absolute bottom-0 left-1/2 -translate-x-1/2">
          <SubmitButtons onCancel={onClose} disabled={loading} />
        </div>

        {loading && (
          <div className="absolute inset-0 bg-white/50 flex items-center justify-center rounded-lg">
            <CircularProgress size={40} />
          </div>
        )}
      </form>
    </DialogUI>
  );
};

export default CenterSettingModal;
