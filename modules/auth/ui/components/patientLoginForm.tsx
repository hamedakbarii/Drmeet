"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import { Checkbox, FormControlLabel, FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";

import { getUserDetail } from "@/common/services";
import { LoginPatient } from "../../services";
import { randomNumberGenerator } from "@/lib/randomNumberGenerator";

import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { Captcha } from "@/common/ui/captcha";
import { PasswordField } from "@/common/ui/passwordField";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { LoginPatientSchema } from "@/constants/schemas";
import { ICONS } from "@/constants/icons";
import { User } from "@/constants/enums/user";
import { PatientTypes } from "@/constants/enums/patientTypes";
import { IPatientPersonalInfo } from "@/common/services/models/IGetUserDetailResponse";

export const PatientLoginForm = () => {
  const { dispatchToken, dispatchUserType } = useAppCookieStore((s) => s);
  const { dispatchUser } = useAppLocalStorageStore((s) => s);
  const {
    control,
    formState: { errors },
    handleSubmit,
    getValues,
    setValue,
    resetField,
    watch,
  } = useForm<z.infer<typeof LoginPatientSchema>>({
    defaultValues: {
      username: "",
      password: "",
      captcha: "",
      patientType: PatientTypes.DrMeet,
      captchaCode: randomNumberGenerator(),
    },
    resolver: zodResolver(LoginPatientSchema),
  });
  const [isPending, startTransition] = useTransition();
  const abortControllerRef = useRef<AbortController | null>(null);

  const router = useRouter();
  const searchParams = useSearchParams();

  const [check, setCheck] = useState<boolean | null>(null);

  const handleRefresh = () => {
    setCheck(null);
    resetField("captcha");
    setValue("captchaCode", randomNumberGenerator());
  };

  const onSubmit = async (values: z.infer<typeof LoginPatientSchema>) => {
    try {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      startTransition(async () => {
        const res = await LoginPatient(
          {
            username: values.username,
            password: values.password,
            patientType: values.patientType,
          },
          {
            signal: controller.signal,
          }
        );

        if (!res || !res.data) return;

        const {
          data: { token: tokenObj },
        } = res;

        toast.success("عملیات با موفقیت انجام شد");
        dispatchToken(tokenObj);

        const userInfoRes = await getUserDetail();

        if (!userInfoRes || !userInfoRes.data) return;

        const userInfo = userInfoRes.data;

        dispatchUser(userInfo.user);
        dispatchUserType(userInfo.userType);

        const redirectUrl = searchParams.get("redirectUrl");
        if (!redirectUrl) return router.replace("/dashboard");
        return router.replace(redirectUrl);
      });
    } catch (error) {
      console.log("ERROR_IN_LOGIN_FORM", error);
    }
  };

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return (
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

      <Grid className="flex justify-between items-center">
        <Controller
          control={control}
          name="patientType"
          render={({ field }) => (
            <FormControlLabel
              className="!m-0 !p-0"
              classes={{
                label: "!text-sm",
              }}
              control={
                <Checkbox
                  size="small"
                  checked={field.value === PatientTypes.ParsizTeb}
                  onChange={(e, c) =>
                    field.onChange(
                      c ? PatientTypes.ParsizTeb : PatientTypes.DrMeet
                    )
                  }
                />
              }
              name="patientType"
              label="ورود با اطلاعات پارسیزطب"
            />
          )}
        />
        <Link
          href="/forgotPassword"
          className="text-primary hover:underline inline-block text-sm"
        >
          رمز ورود را فراموش کرده اید؟
        </Link>
      </Grid>

      <Grid className="my-2">
        <ButtonUI
          disabled={isPending}
          type="submit"
          fullWidth
          className="!bg-primary-dark  hover:!bg-primary disabled:!bg-gray-200 disabled:!text-gray-500 !text-base !py-2 !rounded-lg !flex !items-center !gap-2"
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
      </Grid>
    </form>
  );
};
