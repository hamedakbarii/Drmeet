"use client";

import * as z from "zod";
import { Controller, useFormContext } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import { FormLabel, MenuItem, Select } from "@mui/material";
import { useEffect, useState } from "react";
import { ErrorMessage } from "@hookform/error-message";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { getInsurances } from "../../services";

import { TextFieldUI } from "@/common/ui/textFieldUI";
import { PasswordField } from "@/common/ui/passwordField";
import { DatePickerUI } from "@/common/ui/datePickerUI";

import { EditProfileSchema } from "@/constants/schemas";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

interface UserInfoSectonProps {
  isPending: boolean;
}

export const UserInfoSecton = ({ isPending }: UserInfoSectonProps) => {
  const {
    control,
    formState: { errors },
  } = useFormContext<z.infer<typeof EditProfileSchema>>();

  const [insuranceOptions, setInsuranceOptions] = useState<
    ICustomAutoCompleteOptions[]
  >([]);
  const [supplementInsuranceOptions, setSupplementInsuranceOptions] = useState<
    ICustomAutoCompleteOptions[]
  >([]);

  // TODO: use the SelectList API
  const { onSubmit: getInsuranceOptions, isPending: isFetching } =
    useAbortableCall(async ({ signal }: { signal?: AbortSignal }) => {
      console.log(signal);
      const insurance = await getInsurances({
        IsBaseInsurance: true,
        PageNumber: 1,
        PageSize: 50,
      });
      const supplementInsurance = await getInsurances({
        IsBaseInsurance: false,
        PageNumber: 1,
        PageSize: 50,
      });
      if (!insurance || !supplementInsurance) return null;

      const insuranceOptions = insurance.list.map((insurance) => ({
        label: insurance.name,
        value: insurance.id,
      }));
      const supplementInsuranceOptions = insurance.list.map(
        (suppInsurance) => ({
          label: suppInsurance.name,
          value: suppInsurance.id,
        })
      );

      setInsuranceOptions(insuranceOptions);
      setSupplementInsuranceOptions(supplementInsuranceOptions);
    });

  useEffect(() => {
    getInsuranceOptions();
  }, []);

  return (
    <Grid className="w-full max-w-xs sm:max-w-sm md:max-w-full space-y-3">
      <Grid
        container
        columns={{ xs: 1, md: 2 }}
        spacing={1.5}
        className="flex items-center justify-center"
      >
        <Grid className="w-full max-w-xs">
          <FormLabel htmlFor="userName">نام کاربری</FormLabel>
          <Controller
            control={control}
            name="userName"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                disabled
                placeholder="نام کاربری"
                autoComplete="userName"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="userName"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
        <Grid className="w-full max-w-xs">
          <FormLabel htmlFor="password">رمز عبور جدید</FormLabel>
          <Controller
            control={control}
            name="password"
            render={({ field }) => (
              <PasswordField
                {...field}
                disabled={isPending}
                autoComplete="current-password"
              />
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
      </Grid>

      <Grid
        container
        columns={{ xs: 1, md: 2 }}
        spacing={1.5}
        className="flex items-center justify-center"
      >
        <Grid className="w-full max-w-xs">
          <FormLabel htmlFor="confirmPassword">تائید رمز عبور جدید</FormLabel>
          <Controller
            control={control}
            name="confirmPassword"
            render={({ field }) => (
              <PasswordField
                {...field}
                disabled={isPending}
                autoComplete="current-password"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="confirmPassword"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
        <Grid className="w-full max-w-xs">
          <FormLabel htmlFor="firstName">نام</FormLabel>
          <Controller
            control={control}
            name="firstName"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                disabled={isPending}
                placeholder="نام"
                autoComplete="firstName"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="firstName"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
      </Grid>

      <Grid
        container
        columns={{ xs: 1, md: 2 }}
        spacing={1.5}
        className="flex items-center justify-center"
      >
        <Grid className="w-full max-w-xs">
          <FormLabel htmlFor="lastName">نام خانوادگی</FormLabel>
          <Controller
            control={control}
            name="lastName"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                disabled={isPending}
                autoComplete="lastName"
                placeholder="نام خانوادگی"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="lastName"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
        <Grid className="w-full max-w-xs">
          <FormLabel htmlFor="mobile">تلفن همراه</FormLabel>
          <Controller
            control={control}
            name="mobile"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                type="number"
                disabled={isPending}
                placeholder="تلفن همراه"
                autoComplete="mobile"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="mobile"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
      </Grid>

      <Grid
        container
        columns={{ xs: 1, md: 2 }}
        spacing={1.5}
        className="flex items-center justify-center"
      >
        <Grid className="w-full max-w-xs">
          <FormLabel htmlFor="nationalCode">کد ملی</FormLabel>
          <Controller
            control={control}
            name="nationalCode"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                disabled={true}
                autoComplete="nationalCode"
                placeholder="کد ملی"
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
        <Grid className="w-full max-w-xs">
          <FormLabel htmlFor="insurance">بیمه</FormLabel>
          <Controller
            control={control}
            name="insurance"
            render={({ field }) => (
              <Select
                {...field}
                disabled={isPending}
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
            name="insurance"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
      </Grid>

      <Grid
        container
        columns={{ xs: 1, md: 2 }}
        spacing={1.5}
        className="flex items-center justify-center"
      >
        <Grid className="w-full max-w-xs">
          <FormLabel htmlFor="birthDay">تاریخ تولد</FormLabel>
          <Controller
            control={control}
            name="birthDay"
            render={({ field }) => (
              <DatePickerUI
                {...field}
                fullWidth
                mode="single"
                disabled={isPending}
                placeholder={null}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="birthDay"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
        <Grid className="w-full max-w-xs">
          <FormLabel htmlFor="email">ایمیل</FormLabel>
          <Controller
            control={control}
            name="email"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                fullWidth
                disabled={isPending}
                autoComplete="mobile"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="email"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
      </Grid>
    </Grid>
  );
};
