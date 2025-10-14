"use client";

import * as z from "zod";
import { FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { Controller, useFormContext } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";

import { ButtonUI } from "@/common/ui/buttonUI";
import { PasswordField } from "@/common/ui/passwordField";
import { TextFieldUI } from "@/common/ui/textFieldUI";

import { CenterRegisterSchema } from "@/constants/schemas";
import { ICONS } from "@/constants/icons";

export const UserInfoStep = () => {
  const {
    control,
    formState: { errors, isSubmitting },
    setValue,
    getValues,
  } = useFormContext<z.infer<typeof CenterRegisterSchema>>();

  const handleBack = () => {
    setValue("step", step - 1);
  };

  const step = getValues("step");

  return (
    <div className="flex flex-col gap-3 w-full max-w-lg">
      <Grid className="w-full">
        <FormLabel htmlFor="adminName">ادمین</FormLabel>
        <Controller
          control={control}
          name="userInfo.adminName"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={isSubmitting}
              autoComplete="current-password"
              id="adminName"
              placeholder="رمز عبور جدید را وارد کنید"
            />
          )}
        />

        <ErrorMessage
          errors={errors}
          name="userInfo.adminName"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>
      <Grid className="w-full">
        <FormLabel htmlFor="password">رمز عبور</FormLabel>
        <Controller
          control={control}
          name="userInfo.password"
          render={({ field }) => (
            <PasswordField
              {...field}
              disabled={isSubmitting}
              id="password"
              autoComplete="current-password"
              placeholder="رمز عبور جدید خود را وارد کنید"
            />
          )}
        />

        <ErrorMessage
          errors={errors}
          name="userInfo.password"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>
      <Grid className="w-full">
        <FormLabel htmlFor="confirmPassword">تائید رمز عبور</FormLabel>
        <Controller
          control={control}
          name="userInfo.confirmPassword"
          render={({ field }) => (
            <PasswordField
              {...field}
              disabled={isSubmitting}
              autoComplete="current-password"
              id="confirmPassword"
              placeholder="رمز عبور جدید را وارد کنید"
            />
          )}
        />

        <ErrorMessage
          errors={errors}
          name="userInfo.confirmPassword"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>
      <Grid className="w-full flex items-center justify-between gap-2">
        <ButtonUI
          disabled={isSubmitting}
          type="submit"
          className="!w-full lg:!w-fit !flex !items-center !gap-2 !shadow-none disabled:!bg-gray-200 disabled:!text-gray-500 !bg-primary-dark hover:!bg-primary !text-gray-50 !text-sm !px-4 !py-2"
        >
          {isSubmitting ? (
            <ICONS.Loader className="size-5 animate-spin" />
          ) : (
            <>
              <ICONS.User className="size-5" />
              ثبت
            </>
          )}
        </ButtonUI>
        <ButtonUI
          disabled={isSubmitting}
          type="button"
          onClick={handleBack}
          className="!w-full lg:!w-fit !mr-auto !shadow-none !bg-transparent hover:!bg-gray-50 disabled:!text-gray-200 !text-primary-dark hover:!text-primary !text-sm !px-5 !py-2"
        >
          برگشت
        </ButtonUI>
      </Grid>
    </div>
  );
};
