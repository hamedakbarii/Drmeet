"use client";

import * as z from "zod";
import { useFormContext, Controller } from "react-hook-form";
import { OtpInput } from "reactjs-otp-input";

import { ForgotPasswordSchema } from "@/constants/schema";

export const SmsVerification = () => {
  const { control } = useFormContext<z.infer<typeof ForgotPasswordSchema>>();

  return (
    <div>
      <h3 className="text-base text-gray-600 text-center">کد تائید پیامک شده را وارد کنید</h3>
      <Controller
        name="smsVerification.confirmCode"
        control={control}
        render={({ field }) => (
          <OtpInput
            {...field}
            isInputNum
            focusStyle={
              {
                backgroundColor:"black"
              }
            }
            shouldAutoFocus
            numInputs={4}
            separator={<span>-</span>}
          />
        )}
      />
    </div>
  );
};
