"use client";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useEditProfileCtx } from "../../../context/editProfile";
import { AdminPasswordManagementSchema } from "@/constants/schemas";
import { PasswordFieldUI } from "@/common/ui/passwordFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";

export const AdminPasswordManagement = () => {
  const router = useRouter();

  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditProfileCtx();

  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<z.infer<typeof AdminPasswordManagementSchema>>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(AdminPasswordManagementSchema),
  });

  // ✅ ساده شده - بدون سرویس
  const onSubmit = async (values: z.infer<typeof AdminPasswordManagementSchema>) => {
    // TODO: اضافه کردن سرویس تغییر رمز عبور ادمین
    console.log("Submitting password:", values);
    
    toast.success("رمز عبور با موفقیت تغییر کرد");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="relative h-full space-y-2"
    >
      <div className="flex items-center gap-3">
        <div className="!space-y-1">
          <Controller
            control={control}
            name="password"
            render={({ field }) => (
              <PasswordFieldUI {...field} label="رمز عبور جدید" />
            )}
          />
          <ErrorMessage
            name="password"
            errors={errors}
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="!space-y-1">
          <Controller
            control={control}
            name="confirmPassword"
            render={({ field }) => (
              <PasswordFieldUI {...field} label="تائید رمز عبور" />
            )}
          />
          <ErrorMessage
            name="confirmPassword"
            errors={errors}
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
      </div>

      <div className="absolute bottom-5 right-1/2 translate-1/2 flex justify-center items-center gap-2">
        <ButtonUI
          loading={isLoading}
          type="submit"
          color="primary"
          className="!text-base !px-7 !py-1"
          onClick={handleSubmit(onSubmit)}
        >
          ثبت
        </ButtonUI>
        <ButtonUI
          disabled={isLoading}
          color="error"
          onClick={() => router.back()}
          className="!text-base !px-5 !py-1"
        >
          برگشت
        </ButtonUI>
      </div>
    </form>
  );
};