"use client";

import { useState } from "react";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import { FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";

import { Login } from "@/modules/auth/services";
import { randomNumberGenerator } from "@/lib/randomNumberGenerator";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { Captcha } from "@/common/ui/captcha";
import { PasswordField } from "@/common/ui/passwordField";

import { LoginSchema } from "@/constants/schemas";
import { ICONS } from "@/constants/icons";
import { PatientTypes } from "@/constants/enums";
import { Steps } from ".";
import Link from "next/link";

type LoginSchemaType = z.infer<ReturnType<typeof LoginSchema>>;

interface AuthProps {
  onComplete: () => void;
  onChangeStep: (step: Steps, nationalCode?: string) => void;
}

export const Auth = ({ onComplete, onChangeStep }: AuthProps) => {
  const { dispatchToken } = useAppCookieStore((s) => s);

  const [check, setCheck] = useState<boolean | null>(null);
  const [showCaptcha, setShowCaptcha] = useState(false);

  const {
    control,
    formState: { errors },
    handleSubmit,
    getValues,
    setValue,
    resetField,
  } = useForm<LoginSchemaType>({
    defaultValues: {
      username: "",
      password: "",
      captcha: "",
      patientType: PatientTypes.DrMeet,
      captchaCode: randomNumberGenerator(),
    },
    resolver: zodResolver(LoginSchema(showCaptcha)),
  });

  const handleRefresh = () => {
    setCheck(null);
    resetField("captcha");
    setValue("captchaCode", randomNumberGenerator());
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: LoginSchemaType, { signal }) => {
      const data = await Login(
        {
          username: values.username,
          password: values.password,
        },
        {
          signal,
        },
      );

      if (!data) throw new Error("No token returned");

      const { token: tokenObj } = data;

      return tokenObj;
    },
    async (tokenObj) => {
      if (!tokenObj) return;

      dispatchToken(tokenObj);

      toast.success("عملیات با موفقیت انجام شد");

      onComplete();
      if (showCaptcha) setShowCaptcha(false);
    },
    () => {
      setShowCaptcha(true);
      handleRefresh();
    },
  );

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
        <Grid>
          <FormLabel htmlFor="username">نام کاربری</FormLabel>
          <Controller
            control={control}
            name="username"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                autoFocus
                disabled={isPending}
                id="username"
                placeholder="نام کاربری خود را وارد کنید"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="username"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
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
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </Grid>

        {showCaptcha && (
          <Grid>
            <Controller
              name="captcha"
              control={control}
              render={({ field }) => (
                <Captcha
                  disabled={isPending}
                  captcha={field.value!}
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
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </Grid>
        )}

        <div className="w-full flex justify-between items-center">
          <button
            type="button"
            onClick={() => onChangeStep(Steps.OtpAuth)}
            className="text-sm text-[#019CE3] hover:underline cursor-pointer"
          >
            ورود با رمز یکبار مصرف
          </button>
        </div>

        <Grid className="my-2">
          <ButtonUI
            disabled={isPending}
            type="submit"
            fullWidth
            className="!text-base !py-2 !rounded-lg !flex !items-center !gap-2 !bg-[#019CE3]"
          >
            {isPending ? (
              <ICONS.Loader className="size-5 animate-spin" />
            ) : (
              <>
                <ICONS.LogOut className="size-5" />
                ورود
              </>
            )}
          </ButtonUI>

          <Link href={"/register"}>
            <p className="text-sm text-[#019CE3] hover:underline cursor-pointer mt-8">
              ثبت نام
            </p>
          </Link>
        </Grid>
      </form>
    </>
  );
};
