"use client";

import * as z from "zod";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { CenterRegister } from "@/modules/auth/services";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { BaseInfoStep } from "./baseInfoStep";
import { UserInfoStep } from "./userInfoStep";

import { CenterRegisterSchema } from "@/constants/schemas";
import { getUserDetail } from "@/common/services";
import { User } from "@/constants/enums/user";

export const CenterRegisterForm = () => {
  const { workPlace, dispatchToken, dispatchWorkPlace } = useAppCookieStore(
    (s) => s
  );
  const { dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const form = useForm<z.infer<typeof CenterRegisterSchema>>({
    defaultValues: {
      baseInfo: {
        name: "",
        centerType: "",
        city: "",
        province: "",
        region: "",
      },
      userInfo: {
        adminName: "",
        password: "",
        confirmPassword: "",
      },
      step: 1,
    },
    resolver: zodResolver(CenterRegisterSchema),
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

  const onSubmit = async (values: z.infer<typeof CenterRegisterSchema>) => {
    try {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      const res = await CenterRegister(
        {
          name: values.baseInfo.name,
          centerTypeId: +values.baseInfo.centerType,
          provinceId: +values.baseInfo.province,
          cityId: +values.baseInfo.city,
          region: values.baseInfo.region,
          adminName: values.userInfo.adminName,
          password: values.userInfo.password,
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
      const centerInfo = userInfo.user.centersInfo || [];

      const workPlace = {
        centerId: centerInfo[0].id,
        departmentId: null,
        centerType: centerInfo[0].type,
        userType: User.Center,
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
