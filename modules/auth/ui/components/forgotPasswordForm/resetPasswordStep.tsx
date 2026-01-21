"use client";

import { useRouter } from "next/navigation";
import { useEffect, useTransition } from "react";
import * as z from "zod";
import { Controller, useForm, useFormContext } from "react-hook-form";
import toast from "react-hot-toast";
import { ErrorMessage } from "@hookform/error-message";
import { zodResolver } from "@hookform/resolvers/zod";
import Grid from "@mui/material/Grid2";
import { FormLabel } from "@mui/material";

import { wait } from "@/lib/wait";

import { PasswordField } from "@/common/ui/passwordField";
import { ButtonUI } from "@/common/ui/buttonUI";

import {
  ForgotPasswordResetPasswordSchema,
  ForgotPasswordSchema,
} from "@/constants/schemas";
import { ICONS } from "@/constants/icons";

export const ResetPasswordStep = () => {
  const { setValue: contextSetValues, getValues: contextGetValues } =
    useFormContext<z.infer<typeof ForgotPasswordSchema>>();
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<z.infer<typeof ForgotPasswordResetPasswordSchema>>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(ForgotPasswordResetPasswordSchema),
  });
  const router = useRouter();
  const controller = new AbortController();

  const [isPending, startTransition] = useTransition();

  const onSubmit = async (
    values: z.infer<typeof ForgotPasswordResetPasswordSchema>
  ) => {
    try {
      startTransition(async () => {
        console.log(values);
        // TODO: Make API Call to get verificationCode and pass the controller.signal
        await wait(2000);

        toast.success("عملیات با موفقیت انجام شد");
        router.replace("/login");
      });
    } catch (error) {
      console.log("ERROR_IN_FORGET_PASSWORD_RESET_PASSWORD_STEP", error);
    }
  };

  useEffect(() => {
    return () => controller.abort();
  }, []);

  const step = contextGetValues("step");

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-6 w-full max-w-lg"
    >
      <Grid>
        <FormLabel htmlFor="password">رمز عبور جدید</FormLabel>
        <Controller
          control={control}
          name="password"
          render={({ field }) => (
            <PasswordField
              {...field}
              autoFocus
              id="password"
              autoComplete="current-password"
              placeholder="رمز عبور جدید خود را وارد کنید"
            />
          )}
        />

        <ErrorMessage
          errors={errors}
          name="password"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </Grid>
      <Grid>
        <FormLabel htmlFor="confirmPassword">تائید رمز عبور جدید</FormLabel>
        <Controller
          control={control}
          name="confirmPassword"
          render={({ field }) => (
            <PasswordField
              {...field}
              autoComplete="current-password"
              id="confirmPassword"
              placeholder="رمز عبور جدید را وارد کنید"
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

      <div className="flex items-center justify-between gap-2">
        <ButtonUI
          disabled={isPending}
          type="submit"
          className="!w-full lg:!w-fit !flex !items-center !gap-2 !shadow-none disabled:!bg-gray-200 disabled:!text-gray-500 !bg-primary-dark hover:!bg-primary !text-gray-50 !text-sm !px-4 !py-2"
        >
          {isPending ? (
            <ICONS.Loader className="size-5 animate-spin" />
          ) : (
            <>
              <ICONS.Refresh className="size-5" />
              بازنشانی رمزعبور
            </>
          )}
        </ButtonUI>
        <ButtonUI
          disabled={isPending}
          type="button"
          onClick={() => contextSetValues("step", step - 1)}
          className="!w-full lg:!w-fit !mr-auto !shadow-none !bg-transparent hover:!bg-gray-50 disabled:!text-gray-200 !text-primary-dark hover:!text-primary !text-sm !px-5 !py-2"
        >
          برگشت
        </ButtonUI>
      </div>
    </form>
  );
};
