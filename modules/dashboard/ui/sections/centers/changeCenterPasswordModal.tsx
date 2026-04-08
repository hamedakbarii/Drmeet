"use client";
import * as z from "zod";
import { useEffect, useState } from "react";
import { Controller, useForm, FormProvider } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";
import toast from "react-hot-toast";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";
import { ICONS } from "@/constants/icons";
import { changeCenterPassword, getCenterUsers } from "@/modules/dashboard/services";
import { zodResolver } from "@hookform/resolvers/zod";

const ChangePasswordSchema = z
  .object({
    userId: z.string().min(1, "لطفا یک کاربر را انتخاب کنید"),
    newPassword: z
      .string()
      .min(6, "پسورد باید حداقل ۶ کاراکتر باشد")
      .max(50, "پسورد نباید بیش از ۵۰ کاراکتر باشد"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "پسوردها با یکدیگر مطابقت ندارند",
    path: ["confirmPassword"],
  });

type IChangePasswordForm = z.infer<typeof ChangePasswordSchema>;

interface ChangePasswordModalProps {
  centerId: number;
  centerName: string;
  disabled?: boolean;
  onClose: () => void;
}

export const ChangeCenterPasswordModal = ({
  centerId,
  centerName,
  disabled,
  onClose,
}: ChangePasswordModalProps) => {
  const [userOptions, setUserOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const methods = useForm<IChangePasswordForm>({
    resolver: zodResolver(ChangePasswordSchema),
    defaultValues: {
      userId: "",
      newPassword: "",
      confirmPassword: "",
    },
    mode: "onChange",
  });

  const {
    control,
    formState: { errors, isValid },
    handleSubmit,
    watch,
    reset,
  } = methods;

  const [showPassword, setShowPassword] = useState(false);

  // تابع لود کاربران
  const loadUsers = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const data = await getCenterUsers(
      {
        CenterId: centerId,
        Q: params.searchedValue,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal }
    );
    console.log("center of users",data)
    if (!data || !data.data) return;
    console.log(data)
    const newOptions = data.data.map((d: { userId: any; userName: any; }) => ({
      label: d.userName,
      value: d.userId,
    }));

    setUserOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions]
    );

     return {
        list: data.data,
        pagination: data.pagination,  
  };
  };

  // لود کاربران در اولین رندر
  useEffect(() => {
    const abortController = new AbortController();
    loadUsers({ searchedValue: "", PageNumber: 1, PageSize: 50 }, abortController.signal);
    
    return () => abortController.abort();
  }, []);

  const { isPending, onSubmit } = useAbortableCall(
    async (values: IChangePasswordForm, { signal }) => {
      const res = await changeCenterPassword(
        {
          userId: Number(values.userId),
          password: values.newPassword,
        },
        { signal }
      );
      if (!res) return;
      return res.message;
    },
    (message) => {
      if (message) toast.success(message);
      reset();
      onClose();
    }
  );

  const onSubmitForm = (data: IChangePasswordForm) => {
    onSubmit(data);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const newPassword = watch("newPassword");

  return (
    <DialogUI
      open
      onClose={handleClose}
      title="تغییر پسورد مرکز"
      maxWidth="sm"
      fullWidth
    >
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
          <div className="text-sm text-gray-600 mb-4 p-3 bg-gray-50 rounded-lg">
            <span className="font-bold">مرکز:</span> {centerName}
          </div>

          <Grid className="w-full">
            <FormLabel htmlFor="userId">انتخاب کاربر</FormLabel>
           <Controller
                control={control}
                name="userId"
                render={({ field }) => (
                <AutocompleteCustom
                {...field}
                id="userId"
                selectOption={userOptions}
                value={
                userOptions
                    .filter((u) => u && u.value !== undefined)
                    .find((u) => u.value.toString() === field.value) 
                ?? null
}
                onChange={(o) => field.onChange(o ? o.value.toString() : "")}
                onLoadMore={loadUsers}
                placeholder="کاربر مورد نظر را انتخاب کنید"
                disabled={disabled}
                />
            )}
            />
            <ErrorMessage
              errors={errors}
              name="userId"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </Grid>

          <Grid className="w-full">
            <FormLabel htmlFor="newPassword">پسورد جدید</FormLabel>
            <Controller
              control={control}
              name="newPassword"
              render={({ field }) => (
                <TextFieldUI
                  {...field}
                  id="newPassword"
                  autoComplete="new-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="پسورد جدید را وارد کنید"
                  disabled={disabled || isPending}
                  InputProps={{
                    endAdornment: (
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-gray-500 hover:text-gray-700 focus:outline-none"
                      >
                        {showPassword ? (
                          <ICONS.EyeOff className="size-5" />
                        ) : (
                          <ICONS.Eye className="size-5" />
                        )}
                      </button>
                    ),
                  }}
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="newPassword"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </Grid>

          <Grid className="w-full">
            <FormLabel htmlFor="confirmPassword">تکرار پسورد جدید</FormLabel>
            <Controller
              control={control}
              name="confirmPassword"
              render={({ field }) => (
                <TextFieldUI
                  {...field}
                  id="confirmPassword"
                  autoComplete="new-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="پسورد را مجدداً وارد کنید"
                  disabled={disabled || isPending}
                  error={
                    !!errors.confirmPassword ||
                    (!!newPassword && newPassword !== field.value)
                  }
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="confirmPassword"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </Grid>

          <Grid className="!w-full !flex !justify-end gap-2 pt-4">
            <ButtonUI
              type="button"
              variant="outlined"
              color="secondary"
              onClick={handleClose}
              disabled={disabled || isPending}
              className="!px-4 !py-2"
            >
              انصراف
            </ButtonUI>
            <ButtonUI
              type="submit"
              disabled={disabled || isPending || !isValid}
              className="!px-4 !py-2"
            >
              {isPending ? (
                <ICONS.Loader className="size-5 animate-spin" />
              ) : (
                "تغییر پسورد"
              )}
            </ButtonUI>
          </Grid>
        </form>
      </FormProvider>
    </DialogUI>
  );
};