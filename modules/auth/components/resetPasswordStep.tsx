"use client";

import * as z from "zod";
import Grid from "@mui/material/Grid2";
import { FormLabel } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";

import { TextFieldUI } from "@/components/ui/textFieldUI";
import { PasswordField } from "@/components/ui/passwordField";

import { ForgotPasswordSchema } from "@/constants/schema";

export const ResetPasswordStep = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext<z.infer<typeof ForgotPasswordSchema>>();

  return (
    <>
      <Grid>
        <FormLabel htmlFor="confirmCode">کد تائید</FormLabel>
        <Controller
          control={control}
          name="resetPassword.confirmCode"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              id="confirmCode"
              placeholder="کد تائید را وارد کنید"
            />
          )}
        />

        <ErrorMessage
          errors={errors}
          name="resetPassword.confirmCode"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>
      <Grid>
        <FormLabel htmlFor="password">رمز عبور جدید</FormLabel>
        <Controller
          control={control}
          name="resetPassword.password"
          render={({ field }) => (
            <PasswordField
              {...field}
              id="password"
              autoComplete="current-password"
              placeholder="رمز عبور جدید خود را وارد کنید"
            />
          )}
        />

        <ErrorMessage
          errors={errors}
          name="resetPassword.password"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>
      <Grid>
        <FormLabel htmlFor="confirmPassword">تائید رمز عبور جدید</FormLabel>
        <Controller
          control={control}
          name="resetPassword.confirmPassword"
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
          name="resetPassword.confirmPassword"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>
    </>
  );
};
