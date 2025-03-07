"use client";

import * as z from "zod";
import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";

import { randomNumberGenerator } from "@/lib/randomNumberGenerator";

import { Captcha } from "@/components/ui/captcha";
import { TextFieldUI } from "@/components/ui/textFieldUI";

import { ForgotPasswordSchema } from "@/constants/schema";

export const AuthenticationStep = () => {
  const {
    control,
    formState: { errors },
    resetField,
    setValue,
    getValues,
  } = useFormContext<z.infer<typeof ForgotPasswordSchema>>();
  const [check, setCheck] = useState<boolean | null>(null);

  const handleRefresh = () => {
    resetField("authentication.captcha");
    setValue("authentication.captchaCode", randomNumberGenerator());
    setCheck(null);
  };

  console.log(errors);

  return (
    <>
      <Grid>
        <FormLabel htmlFor="nationalCode">کد ملی</FormLabel>
        <Controller
          control={control}
          name="authentication.nationalCode"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              id="nationalCode"
              type="number"
              placeholder="کد ملی خود را وارد کنید"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="authentication.nationalCode"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>
      <Grid>
        <Controller
          name="authentication.captcha"
          control={control}
          render={({ field }) => (
            <Captcha
              captcha={field.value}
              setCaptcha={field.onChange}
              check={check}
              setCheck={setCheck}
              refreshCaptcha={handleRefresh}
              randomString={getValues("authentication.captchaCode")}
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="authentication.captcha"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>
    </>
  );
};
