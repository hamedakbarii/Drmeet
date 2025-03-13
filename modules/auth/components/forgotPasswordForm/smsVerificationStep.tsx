"use client";

import * as z from "zod";
import { useEffect } from "react";
import { useFormContext, Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { zodResolver } from "@hookform/resolvers/zod";
import Grid from "@mui/material/Grid2";

import { ButtonUI } from "@/components/ui/buttonUI";

import {
  ForgotPasswordSchema,
  ForgotPasswordSmsVerificationSchema,
} from "@/constants/schema";
import { OtpInput } from "reactjs-otp-input";

export const SmsVerificationStep = () => {
  const { setValue: contextSetValues, getValues: contextGetValues } =
    useFormContext<z.infer<typeof ForgotPasswordSchema>>();
  const {
    control,
    formState: { errors },
    getValues,
    watch,
    trigger,
  } = useForm<z.infer<typeof ForgotPasswordSmsVerificationSchema>>({
    defaultValues: {
      confirmCode: "",
      smsVerificationCode: contextGetValues("smsVerificationCode"),
    },
    resolver: zodResolver(ForgotPasswordSmsVerificationSchema),
  });

  const step = contextGetValues("step");

  useEffect(() => {
    const confirmCode = watch("confirmCode");

    if (confirmCode.length < 4) return;

    const smsVerificationCode = getValues("smsVerificationCode");

    if (smsVerificationCode !== confirmCode) {
      trigger("confirmCode");
      return;
    }

    contextSetValues("step", step + 1);
  }, [watch("confirmCode")]);

  return (
    <div className="flex flex-col justify-between gap-7 h-[30%]">
      <h3 className="text-base text-gray-600 text-center">
        کد تائید پیامک شده را وارد کنید
      </h3>
      <Controller
        name="confirmCode"
        control={control}
        render={({ field }) => (
          <OtpInput
            {...field}
            isInputNum
            shouldAutoFocus
            numInputs={4}
            hasErrored={!!errors.confirmCode?.message}
            separator={<span>-</span>}
            containerStyle={{
              width: "100%",
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-evenly",
              direction: "ltr",
            }}
            inputStyle={{
              width: "60px",
              border: "1px solid gray",
              borderRadius: "5px",
              color: "#4a5565",
              margin: "0 5px",
              padding: "0 5px",
              fontSize: "18px",
            }}
            errorStyle={{
              border: "1px solid red",
            }}
          />
        )}
      />
      <ErrorMessage
        errors={errors}
        name="confirmCode"
        render={({ message }) => (
          <p className="text-rose-500 text-sm">{message}</p>
        )}
      />

      <Grid className="flex justify-end">
        <ButtonUI
          type="button"
          onClick={() => contextSetValues("step", step - 1)}
          className="!w-full lg:!w-fit !mr-auto !shadow-none !bg-transparent hover:!bg-gray-50 disabled:!text-gray-200 !text-primary-dark hover:!text-primary !text-sm !px-5 !py-2"
        >
          برگشت
        </ButtonUI>
      </Grid>
    </div>
  );
};
