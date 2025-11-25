"use client";

import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { getUserDetail } from "@/common/services";
import { editPatientProfile, getPatientGeneralInfos } from "../../services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { dateObjectToISOString } from "@/lib/dateTimeHelper";

import { ButtonUI } from "@/common/ui/buttonUI";

import { ImageUploadSection } from "../sections/imageUploadSection";
import { UserInfoSecton } from "../sections/userInfoSecton";

import { ICONS } from "@/constants/icons";
import { EditProfileSchema } from "@/constants/schemas";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { User } from "@/constants/enums/user";
import { IGetPaitnetGeneralInfosResponse } from "../../services/models/IGetPaitnetGeneralInfosResponse";

export const EditPatientProfileView = () => {
  const { userInfo, dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  // TODO: Receive User data and fill the defaultValues
  const form = useForm<z.infer<typeof EditProfileSchema>>({
    defaultValues: {
      patientId: 0,
      picture: "",
      firstName: "",
      lastName: "",
      nationalCode: "",
      mobile: "",
      userName: "",
      password: "",
      insurance: 0,
      email: "",
      supplementInsurance: 0,
      birthDay: null,
    },
    resolver: zodResolver(EditProfileSchema),
  });

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof EditProfileSchema>, { signal }) => {
      if (!userInfo || !userInfo.userRoles.includes(User.Patient)) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Patient.)"
        );

        return null;
      }

      let picture: string = "";
      if (values.picture) {
        if (typeof values.picture === "string") picture = values.picture;
        else picture = values.picture.base64;
      }

      const res = await editPatientProfile(
        {
          id: values.patientId,
          firstName: values.firstName,
          lastName: values.lastName,
          mobile: values.mobile,
          nationalCode: values.nationalCode,
          password: values.password,
          confirmPassword: values.password,
          picture,
          insuranceId: !!values.insurance ? values.insurance : undefined,
          email: values.email ?? undefined,
          supplementInsuranceId: !!values.supplementInsurance
            ? values.supplementInsurance
            : undefined,
          birthDay: values.birthDay
            ? dateObjectToISOString(values.birthDay)
            : undefined,
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;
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

  const { isPending: isLoadingData, onSubmit: handleDefaultValues } =
    useAbortableCall<IGetPaitnetGeneralInfosResponse | null>(
      async ({ signal }) => {
        if (!userInfo || !userInfo.userRoles.includes(User.Patient))
          return null;

        const data = await getPatientGeneralInfos({
          signal,
        });
        if (!data) return null;

        return data;
      },
      (result) => {
        if (!result) return;

        const personalInfo = result.user.personalInfo;

        form.setValue("patientId", personalInfo.id);
        form.setValue("firstName", personalInfo.firstName);
        form.setValue("lastName", personalInfo.lastName);
        form.setValue("mobile", personalInfo.mobile || "");
        form.setValue("nationalCode", personalInfo.nationalCode);
        form.setValue("picture", personalInfo.picture);
        form.setValue("userName", personalInfo.nationalCode);
      }
    );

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
          <ImageUploadSection isPending={isLoadingData || isPending} />
          <UserInfoSecton isPending={isLoadingData || isPending} />
          <ButtonUI
            disabled={isLoadingData || isPending}
            type="submit"
            className="!shadow-none !bg-primary hover:!bg-primary-dark disabled:!bg-gray-200 disabled:!text-gray-500 !p-2 !px-4 !rounded-md !text-sm"
          >
            {isPending ? (
              <ICONS.Loader className="animate-spin" />
            ) : (
              <>
                ذخیره
                <ICONS.Save className="mr-2 size-5" />
              </>
            )}
          </ButtonUI>
        </form>
      </FormProvider>
    </main>
  );
};
