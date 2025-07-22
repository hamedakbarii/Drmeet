"use client";

import * as z from "zod";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { BaseInfoStep } from "./baseInfoStep";
import { UserInfoStep } from "./userInfoStep";

import { RegisterSchema } from "@/constants/schema";
import { Register } from "@/modules/auth/services";
import { useAppStore } from "@/common/providers/storeProvider";

export const RegisterForm = () => {
  const dispatchUser = useAppStore((s) => s.dispatchUser);
  const form = useForm<z.infer<typeof RegisterSchema>>({
    defaultValues: {
      baseInfo: {
        firstName: "",
        lastName: "",
        nationalCode: "",
        mobile: "",
      },
      userInfo: {
        password: "",
        confirmPassword: "",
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
        return <UserInfoStep />;
    }
  };

  const router = useRouter();
  const controller = new AbortController();

  const onSubmit = async (values: z.infer<typeof RegisterSchema>) => {
    try {
      const res = await Register(
        {
          firstName: values.baseInfo.firstName,
          lastName: values.baseInfo.lastName,
          nationalCode: values.baseInfo.nationalCode,
          mobile: values.baseInfo.mobile,
          password: values.userInfo.password,
          confirmPassword: values.userInfo.confirmPassword,
        },
        {
          signal: controller.signal,
        }
      );
      if (!res || !res.data) return;

      const { data, message } = res;

      const userInfo = {
        token: data.token,
        patientInfo: {
          patientId: 1,
          firstName: values.baseInfo.firstName,
          lastName: values.baseInfo.lastName,
        },
      };

      dispatchUser(userInfo);

      toast.success(message || "عملیات با موفقیت انجام شد");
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
