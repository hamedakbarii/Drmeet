"use client";

import * as z from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { randomNumberGenerator } from "@/lib/randomNumberGenerator";

import { FormControls, steps, STEPS_TO_STEP_NAMES } from "./formControls";

import { ForgotPasswordSchema } from "@/constants/schema";

export const ForgotPasswordForm = () => {
  const form = useForm<z.infer<typeof ForgotPasswordSchema>>({
    defaultValues: {
      authentication: {
        nationalCode: "",
        captcha: "",
        captchaCode: randomNumberGenerator(),
      },
      smsVerification: {
        confirmCode: "",
      },
      resetPassword: {
        password: "",
        confirmPassword: "",
      },

      step: 1,
    },
    mode: "onChange",
    resolver: zodResolver(ForgotPasswordSchema),
  });

  const onSubmit = async (values: z.infer<typeof ForgotPasswordSchema>) => {
    try {
      console.log(values);
    } catch (error) {
      console.log("ERROR_IN_LOGIN_FORM", error);
    }
  };

  const currentStep = form.watch("step");
  const currentStepName = STEPS_TO_STEP_NAMES[currentStep];

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-6 pt-6 w-full max-w-lg"
      >
        {steps[currentStepName]}
        <FormControls />
      </form>
    </FormProvider>
  );
};
