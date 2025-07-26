"use client";

import * as z from "zod";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { Register } from "@/modules/auth/services";
import { getPatientDetail } from "@/modules/dashboard/services";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { BaseInfoStep } from "./baseInfoStep";
import { UserInfoStep } from "./userInfoStep";

import { RegisterSchema } from "@/constants/schema";

export const RegisterForm = () => {
  const { dispatchToken } = useAppCookieStore((s) => s);
  const { dispatchUser } = useAppLocalStorageStore((s) => s);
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

      toast.success(message || "عملیات با موفقیت انجام شد");

      dispatchToken(data.token);

      const userInfoRes = await getPatientDetail();

      if (!userInfoRes || !userInfoRes.data) return;

      const userInfo = userInfoRes.data;

      dispatchUser(userInfo);

      setTimeout(() => {
        router.replace("/dashboard");
      }, 100);
    } catch (error) {
      console.log("ERROR_IN_REGISTER_FORM", error);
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
