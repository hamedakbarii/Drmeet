"use client";

import * as z from "zod";
import { MouseEvent } from "react";
import { useFormContext } from "react-hook-form";

import { ButtonUI } from "@/components/ui/buttonUI";

import { SmsVerification } from "./smsVerification";
import { ResetPasswordStep } from "./resetPasswordStep";
import { AuthenticationStep } from "./authenticationStep";

import { ForgotPasswordSchema } from "@/constants/schema";

type StepNamesType = keyof Omit<z.infer<typeof ForgotPasswordSchema>, "step">;

export const steps: { [key in StepNamesType]: React.ReactNode } = {
  authentication: <AuthenticationStep />,
  smsVerification: <SmsVerification />,
  resetPassword: <ResetPasswordStep />,
};

export const STEPS_TO_STEP_NAMES: { [key: number]: StepNamesType } = {
  1: "authentication",
  2: "smsVerification",
  3: "resetPassword",
};
export const FormControls = () => {
  const { setValue, trigger, getFieldState, getValues } =
    useFormContext<z.infer<typeof ForgotPasswordSchema>>();

  const handleNext = async (
    e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    await trigger(currentStepName);
    const currentStepHasErrors = getFieldState(currentStepName).invalid;
    if (currentStepHasErrors) return;
    setValue("step", step + 1);
  };

  const step = getValues("step");

  const currentStepName = STEPS_TO_STEP_NAMES[step];

  const isFirstStep = Object.keys(steps)[0] === currentStepName;
  const isLastStep = step === Object.keys(steps).length;

  return (
    <div className="flex items-center justify-start gap-2">
      {isLastStep ? (
        <ButtonUI
          type="submit"
          className="!shadow-none !bg-primary-dark hover:!bg-primary !text-gray-50 !text-sm !px-4 !py-1.5"
        >
          ثبت
        </ButtonUI>
      ) : (
        <ButtonUI
          type="button"
          onClick={handleNext}
          className="!shadow-none !bg-primary-dark hover:!bg-primary !text-gray-50 !text-sm !px-4 !py-1.5"
        >
          بعدی
        </ButtonUI>
      )}

      {!isFirstStep && (
        <ButtonUI
          type="button"
          onClick={() => setValue("step", step - 1)}
          className="!mr-auto !shadow-none !bg-gray-50 hover:!bg-gray-200 disabled:!text-gray-200 !text-primary-dark hover:!text-primary !text-sm !px-5 !py-2"
        >
          برگشت
        </ButtonUI>
      )}
    </div>
  );
};
