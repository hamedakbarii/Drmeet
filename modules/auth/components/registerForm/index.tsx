"use client";

import * as z from "zod";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { wait } from "@/lib/wait";

import { BaseInfoStep } from "./baseInfoStep";
import { SmsVerificationStep } from "./smsVerificationStep";
import { UserInfoStep } from "./userInfoStep";

import { RegisterSchema } from "@/constants/schema";

export const RegisterForm = () => {
  const form = useForm<z.infer<typeof RegisterSchema>>({
    defaultValues: {
      baseInfo: {
        firstName: "",
        lastName: "",
        nationalCode: "",
        mobile: "",
      },
      smsVerification: {
        smsVerificationCode: "",
        confirmCode: "",
      },
      userInfo: {
        userName: "",
        password: "",
        confirmPassword: "",
        gender: "",
        insurance: "",
      },
      step: 1,
    },
    resolver: zodResolver(RegisterSchema),
  });

  const renderSteps = () => {
    const currentStep = +form.watch("step");
    switch (currentStep) {
      case 1:
        return <BaseInfoStep />;
      case 2:
        return <SmsVerificationStep />;
      case 3:
        return <UserInfoStep />;
    }
  };

  const router = useRouter();
  const controller = new AbortController();

  const onSubmit = async (values: z.infer<typeof RegisterSchema>) => {
    try {
      // TODO: Make API Call to add Patient and pass the controller.signal
      console.log(values);
      await wait(2000);

      toast.success("عملیات با موفقیت انجام شد");
      router.replace("/dashboard");
    } catch (error) {
      console.log("ERROR_IN_FORGOT_PASSWORD_AUTHENTICATION_STEP", error);
    }
  };

  useEffect(() => {
    return () => controller.abort();
  }, []);

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>{renderSteps()}</form>
    </FormProvider>
  );
};
