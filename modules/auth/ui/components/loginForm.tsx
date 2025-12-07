"use client";

import { useState } from "react";
import Link from "next/link";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import { Checkbox, FormControlLabel, FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";

import { Login } from "../../services";
import { randomNumberGenerator } from "@/lib/randomNumberGenerator";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { Captcha } from "@/common/ui/captcha";
import { PasswordField } from "@/common/ui/passwordField";
import { WorkPlaceModal } from "@/common/ui/workPlaceModal";

import { LoginSchema } from "@/constants/schemas";
import { ICONS } from "@/constants/icons";
import { PatientTypes } from "@/constants/enums/patientTypes";
import { User } from "@/constants/enums/user";

type LoginSchemaType = z.infer<ReturnType<typeof LoginSchema>>;

export const LoginForm = () => {
  const { dispatchToken, dispatchWorkPlace } = useAppCookieStore((s) => s);
  const { dispatchUserInfo } = useAppLocalStorageStore((s) => s);

  const [openWorkPlace, setOpenWorkPlace] = useState(false);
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
          typeOrigin: values.patientType,
          userType: User.Center
        },
        {
          signal,
        }
      );

      if (!data) throw new Error("No token returned");

      const { token: tokenObj } = data;

      return tokenObj;
    },
    async (tokenObj) => {
      if (!tokenObj) return;

      dispatchToken(tokenObj);

      toast.success("عملیات با موفقیت انجام شد");

      setOpenWorkPlace(true);
      if (showCaptcha) setShowCaptcha(false);
    },
    () => {
      setShowCaptcha(true);
      handleRefresh();
    }
  );

  const handleClose = () => {
    dispatchToken(null);
    dispatchUserInfo(null);
    dispatchWorkPlace(null);

    setOpenWorkPlace(false);
  };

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
                <p className="text-rose-500 text-sm">{message}</p>
              )}
            />
          </Grid>
        )}

        <Grid className="flex flex-col sm:flex-row justify-between sm:items-center !p-0">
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
      {openWorkPlace && <WorkPlaceModal redirect onClose={handleClose} />}
    </>
  );
};
