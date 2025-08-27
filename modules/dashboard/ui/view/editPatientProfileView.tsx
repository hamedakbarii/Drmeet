"use client";

import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { FormProvider, useForm } from "react-hook-form";

import { wait } from "@/lib/wait";

import { ButtonUI } from "@/common/ui/buttonUI";

import { ImageUploadSection } from "../sections/imageUploadSection";
import { UserInfoSecton } from "../sections/userInfoSecton";

import { ICONS } from "@/constants/icons";
import { EditProfileSchema } from "@/constants/schemas";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

export const EditPatientProfileView = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  // TODO: Receive User data and fill the defaultValues
  const form = useForm<z.infer<typeof EditProfileSchema>>({
    defaultValues: {
      // profileImage: user?.personalInfo.picture
      //   ? [user?.personalInfo.picture]
      //   : [],
      profileImage: [],
      firstName: "",
      lastName: "",
      nationalCode: "",
      mobile: "",
      userName: "",
      password: "",
      confirmPassword: "",
      gender: "",
      insurance: "",
    },
    resolver: zodResolver(EditProfileSchema),
    mode: "onChange",
  });
  const [isPending, startTransition] = useTransition();
  const controller = new AbortController();

  const onSubmit = async (values: z.infer<typeof EditProfileSchema>) => {
    try {
      startTransition(async () => {
        // TODO: Make API Call to EditProfile and pass the controller.signal
        await wait(2000);
        console.log(values);
      });
    } catch (error) {
      console.log("ERROR_IN_EDITING_USER_PROFILE", error);
    }
  };

  return (
    <main className="flex items-center justify-center py-2 md:h-[calc(100%-80px)]">
      <FormProvider {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col items-center justify-center space-y-5 w-full max-w-5xl p-3 px-5 border border-gray-300 rounded-md shadow-sm"
        >
          <ImageUploadSection />
          <UserInfoSecton />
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
