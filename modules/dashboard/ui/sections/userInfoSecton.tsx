"use client";

import * as z from "zod";
import { Controller, useFormContext } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import { FormLabel, MenuItem, Select } from "@mui/material";
import { ErrorMessage } from "@hookform/error-message";

import { TextFieldUI } from "@/components/ui/textFieldUI";
import { PasswordField } from "@/components/ui/passwordField";

import { EditProfileSchema } from "@/constants/schema";
import { genders, insuranceOptions } from "@/constants/fakeData";

export const UserInfoSecton = () => {
  const {
    control,
    formState: { errors, isSubmitting },
  } = useFormContext<z.infer<typeof EditProfileSchema>>();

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
                id="userName"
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
                id="password"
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
                id="confirmPassword"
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
                id="firstName"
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
                id="lastName"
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
                id="mobile"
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
                id="nationalCode"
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
          <FormLabel htmlFor="gender">جنسیت</FormLabel>
          <Controller
            control={control}
            name="gender"
            render={({ field }) => (
              <Select
                {...field}
                disabled={isSubmitting}
                id="gender"
                autoComplete="gender"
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
            name="gender"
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
        className="flex items-start justify-center"
      >
        <Grid className="w-full max-w-xs">
          <FormLabel htmlFor="insurance">بیمه</FormLabel>
          <Controller
            control={control}
            name="insurance"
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
            name="insurance"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
      </Grid>
    </Grid>
  );
};
