"use client";

import * as z from "zod";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { RegisterPatient } from "@/modules/auth/services";
import { getUserDetail } from "@/common/services";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { BaseInfoStep } from "./baseInfoStep";
import { UserInfoStep } from "./userInfoStep";

import { RegisterSchema } from "@/constants/schemas";
import { User } from "@/constants/enums/user";

export const PatientRegisterForm = () => {
  const { dispatchToken, dispatchWorkPlace } = useAppCookieStore((s) => s);
  const { dispatchUserInfo } = useAppLocalStorageStore((s) => s);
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
  const abortControllerRef = useRef<AbortController | null>(null);

  const onSubmit = async (values: z.infer<typeof RegisterSchema>) => {
    try {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      const res = await RegisterPatient(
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

      const {
        data: { token: tokenObj },
        message,
      } = res;

      toast.success(message || "عملیات با موفقیت انجام شد");

      dispatchToken(tokenObj);

      const userInfoRes = await getUserDetail({});

      if (!userInfoRes || !userInfoRes.data) return;

      const userInfo = userInfoRes.data;
      const workPlace = {
        centerId: 1,
        departmentId: 1,
        centerType: null,
        userType: User.Patient,
      };

      dispatchWorkPlace(workPlace);
      dispatchUserInfo(userInfo);

      setTimeout(() => {
        router.replace("/dashboard");
      }, 100);
    } catch (error) {
      console.log("ERROR_IN_REGISTER_FORM", error);
    }
  };

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>{renderSteps()}</form>
    </FormProvider>
  );
};
