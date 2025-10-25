"use client";

import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { getUserDetail } from "@/common/services";
import { editPatientProfile } from "../../services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { dateObjectToISOString } from "@/lib/dateTimeHelper";
import { utils } from "@hassanmojab/react-modern-calendar-datepicker";

import { ButtonUI } from "@/common/ui/buttonUI";

import { ImageUploadSection } from "../sections/imageUploadSection";
import { UserInfoSecton } from "../sections/userInfoSecton";

import { ICONS } from "@/constants/icons";
import { EditProfileSchema } from "@/constants/schemas";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { User } from "@/constants/enums/user";

export const EditPatientProfileView = () => {
  const { userInfo, dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  // TODO: Receive User data and fill the defaultValues
  const form = useForm<z.infer<typeof EditProfileSchema>>({
    defaultValues: {
      picture: "",
      firstName: "",
      lastName: "",
      nationalCode: "",
      mobile: "",
      userName: "",
      password: "",
      confirmPassword: "",
      insurance: "",
      email: "",
      supplementInsuranceId: "",
      birthDay: null,
    },
    resolver: zodResolver(EditProfileSchema),
  });

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof EditProfileSchema>, { signal }) => {
      let picture: string = "";
      if (values.picture) {
        if (typeof values.picture === "string") picture = values.picture;
        else picture = values.picture.base64;
      }

      const res = await editPatientProfile(
        {
          firstName: values.firstName,
          lastName: values.lastName,
          mobile: values.mobile,
          nationalCode: values.nationalCode,
          password: values.password,
          confirmPassword: values.confirmPassword,
          picture,
          insuranceId: values.insurance ?? undefined,
          email: values.email ?? undefined,
          supplementInsuranceId: values.supplementInsuranceId ?? undefined,
          birthDay: values.birthDay
            ? dateObjectToISOString(values.birthDay)
            : undefined,
        },
        { signal }
      );
      if (!res || !res.data) return;

      const { message } = res.data;
      const detailRes = await getUserDetail();
      if (!detailRes) return;

      const { data } = detailRes;

      dispatchUserInfo(data);

      return message;
    },
    async (message) => {
      if (typeof message === "string") toast.success(message);
    },
    (error) => console.log(error)
  );

  const handleDefaultValues = () => {
    if (!userInfo || !userInfo.userRoles.includes(User.Patient)) return;

    const {
      user: { personalInfo },
    } = userInfo;
    const { setValue } = form;

    // setValue("firstName", personalInfo.firstName);
    // setValue("lastName", personalInfo.lastName);
    // setValue("mobile", personalInfo.mobile || "");
    // setValue("nationalCode", personalInfo.nationalCode);
    // setValue("picture", personalInfo.picture);
    // setValue("userName", personalInfo.nationalCode);
  };

  useEffect(() => {
    handleDefaultValues();
  }, [userInfo]);

  return (
    <main className="flex items-center justify-center py-2 md:h-[calc(100%-80px)]">
      <FormProvider {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col items-center justify-center space-y-5 w-full max-w-5xl p-3 px-5 border border-gray-300 rounded-md shadow-sm"
        >
          <ImageUploadSection isPending={isPending} />
          <UserInfoSecton isPending={isPending} />
          <ButtonUI
            disabled={isPending}
            type="submit"
            className="!text-base !shadow-none !bg-primary hover:!bg-primary-dark disabled:!bg-gray-200 disabled:!text-gray-500 !p-2 !px-4 !rounded-md"
          >
            {isPending ? (
              <ICONS.Loader className="animate-spin" />
            ) : (
              <>
                ذخیره
                <ICONS.Save className="mr-2" />
              </>
            )}
          </ButtonUI>
        </form>
      </FormProvider>
    </main>
  );
};
