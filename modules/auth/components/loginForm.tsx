"use client";

import { useState } from "react";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import { FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";

import { randomNumberGenerator } from "@/lib/randomNumberGenerator";

import { TextFieldUI } from "@/components/ui/textFieldUI";
import { ButtonUI } from "@/components/ui/buttonUI";
import { Captcha } from "@/components/ui/captcha";

import { LoginSchema } from "@/constants/schema";
import { ICONS } from "@/constants/icons";

export const LoginForm = () => {
  const {
    control,
    formState: { errors },
    handleSubmit,
    getValues,
    setValue,
    resetField,
  } = useForm<z.infer<typeof LoginSchema>>({
    defaultValues: {
      nationalCode: "",
      password: "",
      captcha: "",
      captchaCode: randomNumberGenerator(),
    },
    resolver: zodResolver(LoginSchema),
  });

  const [showPassword, setShowPassword] = useState(false);
  const [check, setCheck] = useState<boolean | null>(null);

  const handleRefresh = () => {
    resetField("captcha");
    setValue("captchaCode", randomNumberGenerator());
  };
  const onSubmit = async (values: z.infer<typeof LoginSchema>) => {
    try {
      console.log(values);
    } catch (error) {
      console.log("ERROR_IN_LOGIN_FORM", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
      <Grid>
        <FormLabel htmlFor="nationalCode">کد ملی</FormLabel>
        <Controller
          control={control}
          name="nationalCode"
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
          name="nationalCode"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>
      <Grid>
        <FormLabel htmlFor="password">رمز عبور</FormLabel>
        <Controller
          control={control}
          name="password"
          render={({ field }) => (
            <div className="relative">
              <input
                {...field}
                className="w-full rounded-sm pl-10 py-2 px-3 text-base font-medium bg-white border border-gray-300 text-gray-600 focus:outline-primary-dark"
                id="password"
                autoComplete="current-password"
                type={showPassword ? "text" : "password"}
                placeholder="رمز عبور خود را وارد کنید"
              />
              {showPassword ? (
                <ICONS.EyeOff
                  onClick={() => setShowPassword(false)}
                  className="size-5 absolute left-6 top-1/2 -translate-1/2 text-gray-700 hover:text-gray-600 transition-colors duration-300 cursor-pointer"
                />
              ) : (
                <ICONS.Eye
                  onClick={() => setShowPassword(true)}
                  className="size-5 absolute left-6 top-1/2 -translate-1/2 text-gray-700 hover:text-gray-600 transition-colors duration-300 cursor-pointer"
                />
              )}
            </div>
          )}
        />
        <ErrorMessage
          errors={errors}
          name="password"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>

      <Grid>
        <Controller
          name="captcha"
          control={control}
          render={({ field }) => (
            <Captcha
              captcha={field.value}
              setCaptcha={field.onChange}
              check={check}
              setCheck={setCheck}
              refreshCaptcha={handleRefresh}
              randomString={getValues("captchaCode")}
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="captcha"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>

      <Grid className="my-10">
        <ButtonUI
          type="submit"
          fullWidth
          className="!bg-primary-dark hover:!bg-primary !text-base !py-2 !rounded-lg"
        >
          ورود
        </ButtonUI>
      </Grid>
    </form>
  );
};
