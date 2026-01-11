"use client";

import { useEffect } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import moment from "jalali-moment";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import _ from "lodash";

import { DayValue, utils } from "@hassanmojab/react-modern-calendar-datepicker";
import { editCenterGeneralInfo } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { numberCheck } from "@/lib/numberCheck";
import { getUserDetail } from "@/common/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { DatePickerUI } from "@/common/ui/datePickerUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useEditProfileCtx } from "../../../context/editProfile";

import { CenterGeneralInfoSchema } from "@/constants/schemas";
import { User } from "@/constants/enums/user";
import { FileUploadUI } from "@/common/ui/fileUploadUI";
import { FileUploadType } from "@/constants/enums/fileUploadType";
import { AccessControl } from "@/lib/accessControl";

const today = utils("fa").getToday();

interface GeneralInfoProps {
  centerInfo: {
    name: string;
    address: string | null;
    bio: string | null;
    description: string | null;
    email: string | null;
    faxNumber: string | null;
    phone: string | null;
    phoneNumber: string | null;
    webSite: string | null;
    dateOfEstablishment: string | null;
    mainPicture: string | null;
    adminDisplayName: string | null;
  };
  getUserInfo: () => void;
}

export const GeneralInfoForm = ({
  centerInfo,
  getUserInfo,
}: GeneralInfoProps) => {
  const { userInfo, dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditProfileCtx();
  const {
    control,
    formState: { isDirty },
    handleSubmit,
    setValue,
  } = useForm<z.infer<typeof CenterGeneralInfoSchema>>({
    defaultValues: {
      address: "",
      name: "",
      bio: "",
      description: "",
      email: "",
      faxNumber: "",
      phone: "",
      phoneNumber: "",
      webSite: "",
      dateOfEstablishment: null,
      mainPicture: "",
      adminDisplayName: "",
    },
    resolver: zodResolver(CenterGeneralInfoSchema),
  });
  const router = useRouter();

  const { onSubmit } = useAbortableCall(
    async (values: z.infer<typeof CenterGeneralInfoSchema>, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }

      if (!isDirty || !workPlace || !workPlace.centerId) return null;

      const { centerId } = workPlace;
      let dateOfEstablishment: string | undefined = undefined;
      let mainPicture: string = "";
      let pictureExtension: string = "";

      if (values.mainPicture) {
        if (typeof values.mainPicture === "string") {
          mainPicture = values.mainPicture;
          pictureExtension = values.mainPicture.substring(
            values.mainPicture.lastIndexOf(".")
          );
        } else {
          mainPicture = values.mainPicture.base64;
          pictureExtension =
            `.${values.mainPicture.path
              .split(".")
              .pop()
              ?.toLocaleLowerCase()}` || ".png";
        }
      }
      if (values.dateOfEstablishment) {
        const { year, month, day } = values.dateOfEstablishment!;

        dateOfEstablishment = moment(
          `${year}/${month}/${day}`,
          "jYYYY/jM/jD"
        ).format("YYYY-MM-DD");
      }

      const res = await editCenterGeneralInfo(
        {
          centerId,
          name: values.name,
          address: values.address ? values.address : undefined,
          bio: values.bio ? values.bio : undefined,
          description: values.description ? values.description : undefined,
          email: values.email ? values.email : undefined,
          faxNumber: values.faxNumber ? values.faxNumber : undefined,
          phone: values.phone ? [values.phone] : undefined,
          phoneNumber: values.phoneNumber ? values.phoneNumber : undefined,
          webSite: values.webSite ? values.webSite : undefined,
          dateOfEstablishment,
          mainPicture,
          pictureExtension,
          adminDisplayName: !!values.adminDisplayName
            ? values.adminDisplayName
            : undefined,
        },
        { signal }
      );
      if (!res) return null;

      return res.message;
    },
    async (message) => {
      if (typeof message === "string") toast.success(message);
      getUserInfo();

      if (!workPlace || !workPlace.centerId) return null;

      const { centerId } = workPlace;
      const res = await getUserDetail({
        centerId,
      });
      if (!res) return;

      dispatchUserInfo(res.data);
    },
    (error) => {
      console.log("ERROR_IN_SUBMITTING_CENTER_GENERAL_INFO_UPDATE", error);
    },
    (isPending) => setIsLoading(isPending)
  );

  useEffect(() => {
    setValue("address", centerInfo.address || "");
    setValue("name", centerInfo.name || "");
    setValue("bio", centerInfo.bio || "");
    setValue("description", centerInfo.description || "");
    setValue("email", centerInfo.email || "");
    setValue("faxNumber", centerInfo.faxNumber || "");
    setValue("phone", centerInfo.phone || "");
    setValue("phoneNumber", centerInfo.phoneNumber || "");
    setValue("webSite", centerInfo.webSite || "");
    setValue("adminDisplayName", centerInfo.adminDisplayName || "");
    if (centerInfo.dateOfEstablishment) {
      if (centerInfo.dateOfEstablishment.startsWith("0001")) return;

      const jMoment = moment.utc(centerInfo.dateOfEstablishment).locale("fa");

      if (!jMoment.isValid()) {
        return;
      }
      const [year, month, day] = jMoment
        .format("jYYYY-jM-jD")
        .split("-")
        .map(Number);

      const jalaliDate = { year, month, day } as DayValue;

      setValue("dateOfEstablishment", jalaliDate);
    }
    setValue("mainPicture", centerInfo.mainPicture || "");
  }, []);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="relative h-full pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <div className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4">
          <Controller
            control={control}
            name="mainPicture"
            render={({ field }) => (
              <FileUploadUI
                {...field}
                disabled={isLoading}
                fileUploadType={FileUploadType.Profile}
                className="mx-auto w-sm min-h-[200px]"
                fileWrapperClassName="w-fit flex flex-col items-center justify-center"
              />
            )}
          />
        </div>
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <TextFieldUI {...field} disabled={isLoading} label="نام مرکز" />
          )}
        />
        <Controller
          control={control}
          name="adminDisplayName"
          render={({ field }) => (
            <TextFieldUI {...field} disabled={isLoading} label="نام مدیر" />
          )}
        />
        <Controller
          control={control}
          name="faxNumber"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={isLoading}
              label="شماره فکس"
              onChange={(v) => numberCheck(v, field.onChange)}
            />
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
          name="phone"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              label="تلفن"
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
        <Controller
          control={control}
          name="webSite"
          render={({ field }) => (
            <TextFieldUI {...field} disabled={isLoading} label="وبسایت" />
          )}
        />
        <Controller
          control={control}
          name="address"
          render={({ field }) => (
            <TextFieldUI {...field} disabled={isLoading} label="آدرس" />
          )}
        />

        <Controller
          control={control}
          name="dateOfEstablishment"
          render={({ field }) => (
            <DatePickerUI
              {...field}
              disabled={isLoading}
              fullWidth
              mode="single"
              maximumDate={today}
              placeholder="تاریخ تاسیس"
            />
          )}
        />

        <div className="md:col-span-2 lg:col-span-3 xl:col-span-4">
          <Controller
            control={control}
            name="description"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                disabled={isLoading}
                label="توضیحات"
                multiline
                rows={5}
              />
            )}
          />
        </div>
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
          color="secondary"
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
