"use client";

import * as z from "zod";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { CenterRegister } from "@/modules/auth/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { getUserDetail } from "@/common/services";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { BaseInfoStep } from "./baseInfoStep";
import { UserInfoStep } from "./userInfoStep";

import { CenterRegisterSchema } from "@/constants/schemas";

type IForm = z.infer<typeof CenterRegisterSchema>;

export const CenterRegisterForm = () => {
  const { dispatchToken, dispatchWorkPlace } = useAppCookieStore((s) => s);
  const { dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const form = useForm<IForm>({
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

  const { onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
      const data = await CenterRegister(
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
          signal,
        }
      );
      if (!data) return;

      return data.token;
    },
    async (tokenObj) => {
      if (!tokenObj) return;

      toast.success("عملیات با موفقیت انجام شد");

      dispatchToken(tokenObj);

      const userInfo = await getUserDetail({});

      if (!userInfo) return;

      const centerInfo = userInfo.user.centersInfo || [];

      const workPlace = {
        centerId: centerInfo[0].id,
        departmentId: null,
        centerType: centerInfo[0].type,
        userType: userInfo.userRoles[0],
      };

      dispatchWorkPlace(workPlace);
      dispatchUserInfo(userInfo);

      setTimeout(() => {
        router.replace("/dashboard");
      }, 100);
    },
    (error) => console.error("ERROR_IN_CENTER_REGISTER_FORM", error)
  );

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>{renderSteps()}</form>
    </FormProvider>
  );
};
