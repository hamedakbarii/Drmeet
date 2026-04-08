"use client";
import { useEffect } from "react";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useEditProfileCtx } from "../../../context/editProfile";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { numberCheck } from "@/lib/numberCheck";
import { ButtonUI } from "@/common/ui/buttonUI";
import { FileUploadUI } from "@/common/ui/fileUploadUI";
import { AdminGeneralInfoSchema } from "@/constants/schemas";
import { FileUploadType } from "@/constants/enums";

interface AdminGeneralInfoProps {
  adminInfo: {
    firstName: string;
    lastName: string;
    email: string | null;
    phoneNumber: string | null;
    bio: string | null;
    mainPicture: string | null;
  };
  getUserInfo: () => void;
}

export const AdminGeneralInfoForm = ({
  adminInfo,
  getUserInfo,
}: AdminGeneralInfoProps) => {
  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditProfileCtx();

  const {
    control,
    formState: { isDirty },
    handleSubmit,
    setValue,
    watch,
  } = useForm<z.infer<typeof AdminGeneralInfoSchema>>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      bio: "",
      picture: "", // تغییر از "" به null هم ممکن است
    },
    resolver: zodResolver(AdminGeneralInfoSchema),
  });

  const router = useRouter();

  // مشاهده مقدار picture
  const pictureValue = watch("picture");

  // ✅ ساده شده - بدون سرویس
  const onSubmit = async (values: z.infer<typeof AdminGeneralInfoSchema>) => {
    // TODO: اضافه کردن سرویس ویرایش اطلاعات ادمین
    console.log("Submitting admin info:", values);
    
    toast.success("اطلاعات با موفقیت ذخیره شد");
    getUserInfo();
  };

  useEffect(() => {
    setValue("firstName", adminInfo.firstName || "");
    setValue("lastName", adminInfo.lastName || "");
    setValue("email", adminInfo.email || "");
    setValue("phoneNumber", adminInfo.phoneNumber || "");
    setValue("bio", adminInfo.bio || "");
    setValue("picture", adminInfo.mainPicture || "");
  }, []);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="relative h-full pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <div className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4">
          {/* <Controller
            control={control}
            name="picture"
            render={({ field }) => (
              <FileUploadUI
                {...field}
                disabled={isLoading}
                fileUploadType={FileUploadType.Profile}
                className="mx-auto w-sm min-h-[200px]"
                fileWrapperClassName="w-fit flex flex-col items-center justify-center"
               
              />
            )}
          /> */}
        </div>

        <Controller
          control={control}
          name="firstName"
          render={({ field }) => (
            <TextFieldUI {...field} disabled={isLoading} label="نام" />
          )}
        />

        <Controller
          control={control}
          name="lastName"
          render={({ field }) => (
            <TextFieldUI {...field} disabled={isLoading} label="نام خانوادگی" />
          )}
        />

        <Controller
          control={control}
          name="phoneNumber"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={isLoading}
              label="موبایل"
              inputProps={{
                maxLength: 11,
              }}
              onChange={(v) => numberCheck(v, field.onChange)}
            />
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <TextFieldUI {...field} disabled={isLoading} label="ایمیل" />
          )}
        />

        <div className="md:col-span-2 lg:col-span-3 xl:col-span-4">
          <Controller
            control={control}
            name="bio"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                disabled={isLoading}
                label="بیوگرافی"
                multiline
                rows={6}
              />
            )}
          />
        </div>
      </div>

      <div className="sticky bottom-0 mt-4 py-2 lg:absolute lg:bottom-5 lg:right-1/2 lg:translate-1/2 flex justify-center items-center gap-2">
        <ButtonUI
          loading={isLoading}
          type="submit"
          color="primary"
          className="!text-base !px-7 !py-1"
          onClick={handleSubmit(onSubmit)}
        >
          ثبت
        </ButtonUI>
        <ButtonUI
          disabled={isLoading}
          color="error"
          onClick={() => router.back()}
          className="!text-base !px-5 !py-1"
        >
          برگشت
        </ButtonUI>
      </div>
    </form>
  );
};