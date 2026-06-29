import { DialogUI } from "@/common/ui/dialogUI";
import { SubmitButtons } from "@/common/ui/submitButtons";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { customAxios, IResBase } from "@/config/interceptor";
import {
  Checkbox,
  FormControlLabel,
  FormGroup,
  CircularProgress,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { getLoggedInUser } from "@/lib/getLoggedInUser";
import toast from "react-hot-toast";

interface IProps {
  centerId: number;
  onClose: () => void;
  selectedCenter: any;
}

interface IFormInputs {
  isCloud: boolean;
  ipAddress: string;
}

const CenterSettingModal = ({ centerId, onClose, selectedCenter }: IProps) => {
  const [loading, setLoading] = useState<boolean>(false);

  const { handleSubmit, control, reset, watch } = useForm<IFormInputs>({
    defaultValues: {
      isCloud: false,
      ipAddress: "",
    },
  });

  const isCloudValue = watch("isCloud");

  const onSubmit = async (data: IFormInputs) => {
    setLoading(true);

    const token = await getLoggedInUser();

    try {
      const res = await customAxios.post<IResBase<any>>(
        "/Center/Update/IpAddress",
        {
          centerId: centerId,
          isCloud: data.isCloud,
          ipAddress: data.ipAddress,
        },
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
            isCloud: data.data.isCloud,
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
        className="w-full flex flex-col gap-6 p-2"
      >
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
                disabled={loading || isCloudValue}
                fullWidth
                helperText={
                  isCloudValue
                    ? "در حالت ابری نیازی به وارد کردن IP نیست"
                    : "آدرس IP مرکز را وارد کنید"
                }
              />
            )}
          />
        </div>

        <div className="flex justify-center items-center gap-3 mt-4">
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
