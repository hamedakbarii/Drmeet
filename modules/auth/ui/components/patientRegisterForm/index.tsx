"use client";

import * as z from "zod";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { RegisterPatient } from "@/modules/auth/services";
import { getUserDetail } from "@/common/services";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { BaseInfoStep } from "./baseInfoStep";
import { UserInfoStep } from "./userInfoStep";

import { RegisterSchema } from "@/constants/schemas";

interface PatientRegisterFormProps {
  nationalCode?: string;
}
type IForm = z.infer<typeof RegisterSchema>;

export const PatientRegisterForm = ({
  nationalCode,
}: PatientRegisterFormProps) => {
  const router = useRouter();
  const { dispatchToken, dispatchWorkPlace } = useAppCookieStore((s) => s);
  const { dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const form = useForm<IForm>({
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

  const { onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
      const data = await RegisterPatient(
        {
          firstName: values.baseInfo.firstName,
          lastName: values.baseInfo.lastName,
          nationalCode: values.baseInfo.nationalCode,
          mobile: values.baseInfo.mobile,
          password: values.userInfo.password,
          confirmPassword: values.userInfo.confirmPassword,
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

      const workPlace = {
        centerId: null,
        departmentId: null,
        centerType: null,
        userType: userInfo.userRoles[0],
      };

      dispatchWorkPlace(workPlace);
      dispatchUserInfo(userInfo);

      setTimeout(() => {
        router.replace("/dashboard");
      }, 100);
    },
    (error) => console.error("ERROR_IN_PATIENT_REGISTER_FORM", error)
  );

  useEffect(() => {
    if (nationalCode) form.setValue("baseInfo.nationalCode", nationalCode);
  }, [nationalCode]);

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>{renderSteps()}</form>
    </FormProvider>
  );
};
