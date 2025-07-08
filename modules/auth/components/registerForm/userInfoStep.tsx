"use client";

import * as z from "zod";
import { Controller, useFormContext } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import Grid from "@mui/material/Grid2";
import { FormLabel, MenuItem, Select } from "@mui/material";

import { TextFieldUI } from "@/components/ui/textFieldUI";
import { ButtonUI } from "@/components/ui/buttonUI";
import { PasswordField } from "@/components/ui/passwordField";

import { RegisterSchema } from "@/constants/schema";
import { ICONS } from "@/constants/icons";
import { genders, insuranceOptions } from "@/constants/fakeData";

export const UserInfoStep = () => {
  const {
    control,
    formState: { errors, isSubmitting },
    setValue,
    getValues,
    resetField,
  } = useFormContext<z.infer<typeof RegisterSchema>>();

  const handleBack = () => {
    setValue("step", step - 2);
    resetField("smsVerification");
  };

  const step = getValues("step");

  return (
    <div className="flex flex-col gap-5 w-full max-w-lg">
      <Grid container columns={2} rowGap={1.5} columnGap={1}>
        <Grid className="w-full lg:w-[250px]">
          <FormLabel htmlFor="userName">نام کاربری</FormLabel>
          <Controller
            control={control}
            name="userInfo.userName"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                disabled={isSubmitting}
                autoFocus
                id="userName"
                autoComplete="userName"
                placeholder="نام کاربری خود را وارد کنید"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="userInfo.userName"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
        <Grid className="w-full lg:w-[250px]">
          <FormLabel htmlFor="password">رمز عبور جدید</FormLabel>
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
        <Grid className="w-full lg:w-[250px]">
          <FormLabel htmlFor="confirmPassword">تائید رمز عبور جدید</FormLabel>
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
        <Grid className="w-full lg:w-[250px]">
          <FormLabel htmlFor="gender">جنسیت</FormLabel>
          <Controller
            control={control}
            name="userInfo.gender"
            render={({ field }) => (
              <Select
                {...field}
                disabled={isSubmitting}
                id="gender"
                className="!w-full !h-10.5"
              >
                {genders.map((g) => (
                  <MenuItem key={g.value} value={g.value}>
                    {g.label}
                  </MenuItem>
                ))}
              </Select>
            )}
          />
          <ErrorMessage
            errors={errors}
            name="userInfo.gender"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
        <Grid className="w-full lg:w-[250px]">
          <FormLabel htmlFor="insurance">بیمه</FormLabel>
          <Controller
            control={control}
            name="userInfo.insurance"
            render={({ field }) => (
              <Select
                {...field}
                disabled={isSubmitting}
                id="insurance"
                className="!w-full !h-10.5"
              >
                {insuranceOptions.map((insurance) => (
                  <MenuItem key={insurance.value} value={insurance.value}>
                    {insurance.label}
                  </MenuItem>
                ))}
              </Select>
            )}
          />
          <ErrorMessage
            errors={errors}
            name="userInfo.insurance"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
      </Grid>
      <Grid className="w-full flex items-center justify-between gap-2">
        <ButtonUI
          disabled={isSubmitting}
          type="submit"
          className="!w-full lg:!w-fit !shadow-none disabled:!bg-gray-200 disabled:!text-gray-500 !bg-primary-dark hover:!bg-primary !text-gray-50 !text-sm !px-4 !py-2"
        >
          {isSubmitting ? (
            <ICONS.Loader className="size-5 animate-spin" />
          ) : (
            "ثبت"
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
