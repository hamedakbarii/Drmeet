"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import { FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";
import toast from "react-hot-toast";

import { randomNumberGenerator } from "@/lib/randomNumberGenerator";
import { wait } from "@/lib/wait";

import { TextFieldUI } from "@/components/ui/textFieldUI";
import { ButtonUI } from "@/components/ui/buttonUI";
import { Captcha } from "@/components/ui/captcha";
import { PasswordField } from "@/components/ui/passwordField";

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
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const controller = new AbortController();

  const [check, setCheck] = useState<boolean | null>(null);

  const handleRefresh = () => {
    resetField("captcha");
    setValue("captchaCode", randomNumberGenerator());
  };
  const onSubmit = async (values: z.infer<typeof LoginSchema>) => {
    try {
      startTransition(async () => {
        console.log(values);
        await wait(2000);

        toast.success("عملیات با موفقیت انجام شد");
        router.replace("/dashboard");
      });
    } catch (error) {
      console.log("ERROR_IN_LOGIN_FORM", error);
    }
  };

  useEffect(() => {
    return () => controller.abort();
  }, []);

  useEffect(() => {
    return () => controller.abort();
  }, []);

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
              autoFocus
              disabled={isPending}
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
              <PasswordField
                {...field}
                disabled={isPending}
                disabled={isPending}
                id="password"
                autoComplete="current-password"
                placeholder="رمز عبور خود را وارد کنید"
              />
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
              disabled={isPending}
              disabled={isPending}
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
          disabled={isPending}
          disabled={isPending}
          type="submit"
          fullWidth
          className="!bg-primary-dark  hover:!bg-primary disabled:!bg-gray-200 disabled:!text-gray-500 !text-base !py-2 !rounded-lg"
        >
          {isPending ? (
            <ICONS.Loader className="size-5 animate-spin" />
          ) : (
            "ورود"
          )}
        </ButtonUI>
      </Grid>
    </form>
  );
};
