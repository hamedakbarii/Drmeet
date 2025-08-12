"use client";

import * as z from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { AuthenticationStep } from "./authenticationStep";
import { SmsVerificationStep } from "./smsVerificationStep";
import { ResetPasswordStep } from "./resetPasswordStep";

import { ForgotPasswordSchema } from "@/constants/schemas";

export const ForgotPasswordForm = () => {
  const form = useForm<z.infer<typeof ForgotPasswordSchema>>({
    defaultValues: {
      smsVerificationCode: "",
      step: 1,
    },
    resolver: zodResolver(ForgotPasswordSchema),
  });

  const renderSteps = () => {
    const currentStep = +form.watch("step");
    switch (currentStep) {
      case 1:
        return <AuthenticationStep />;
      case 2:
        return <SmsVerificationStep />;
      case 3:
        return <ResetPasswordStep />;
    }
  };

  return <FormProvider {...form}>{renderSteps()}</FormProvider>;
};
