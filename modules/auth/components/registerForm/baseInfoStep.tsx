"use client";

import * as z from "zod";
import { useEffect, useTransition } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";
import toast from "react-hot-toast";

import { wait } from "@/lib/wait";

import { TextFieldUI } from "@/components/ui/textFieldUI";
import { ButtonUI } from "@/components/ui/buttonUI";

import { RegisterSchema } from "@/constants/schema";
import { ICONS } from "@/constants/icons";

const smsVerificationCode = "1234";

export const BaseInfoStep = () => {
  const {
    control,
    formState: { errors },
    setValue,
    getValues,
    trigger,
    getFieldState,
  } = useFormContext<z.infer<typeof RegisterSchema>>();
  const [isPending, startTransition] = useTransition();
  const controller = new AbortController();

  const handleNext = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    try {
      e.preventDefault();
      e.stopPropagation();

      await trigger("baseInfo");

      const hasError = getFieldState("baseInfo").error;
      if (hasError) return;

      startTransition(async () => {
        // TODO: Make API Call to get verificationCode and pass the controller.signal

        await wait(2000);
        const step = getValues("step");

        toast.success("کد تائید ارسال شد");

        setValue("smsVerification.smsVerificationCode", smsVerificationCode);
        setValue("step", step + 1);
      });
    } catch (error) {
      console.log("ERROR_IN_FORGOT_PASSWORD_AUTHENTICATION_STEP", error);
    }
  };

  useEffect(() => {
    return () => controller.abort();
  }, []);

  return (
    <div className="flex flex-col gap-5 w-full max-w-lg">
      <Grid container columns={2} rowGap={1.5} columnGap={1}>
        <Grid className="w-full lg:w-[250px]">
          <FormLabel htmlFor="firstName">نام</FormLabel>
          <Controller
            control={control}
            name="baseInfo.firstName"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                autoFocus
                id="firstName"
                autoComplete="firstName"
                placeholder="نام خود را وارد کنید"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="baseInfo.firstName"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
        <Grid className="w-full lg:w-[250px]">
          <FormLabel htmlFor="lastName">نام خانوادگی</FormLabel>
          <Controller
            control={control}
            name="baseInfo.lastName"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                id="lastName"
                autoComplete="lastName"
                placeholder="نام خانوادگی خود را وارد کنید"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="baseInfo.lastName"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
        <Grid className="w-full lg:w-[250px]">
          <FormLabel htmlFor="nationalCode">کد ملی</FormLabel>
          <Controller
            control={control}
            name="baseInfo.nationalCode"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                id="nationalCode"
                autoComplete="nationalCode"
                type="number"
                placeholder="کد ملی خود را وارد کنید"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="baseInfo.nationalCode"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
        <Grid className="w-full lg:w-[250px]">
          <FormLabel htmlFor="mobile">تلفن همراه</FormLabel>
          <Controller
            control={control}
            name="baseInfo.mobile"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                id="mobile"
                autoComplete="mobile"
                type="number"
                placeholder="تلفن همراه خود را وارد کنید"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="baseInfo.mobile"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </Grid>
        <Grid className="lg:my-5 !w-full">
          <ButtonUI
            disabled={isPending}
            type="button"
            onClick={handleNext}
            className="!m-0 !w-full lg:!w-fit !shadow-none disabled:!bg-gray-200/80 disabled:!text-gray-500 !bg-primary-dark hover:!bg-primary !text-gray-50 !text-sm !px-4 !py-2"
          >
            {isPending ? (
              <ICONS.Loader className="size-5 animate-spin" />
            ) : (
              "بعدی"
            )}
          </ButtonUI>
        </Grid>
      </Grid>
    </div>
  );
};
