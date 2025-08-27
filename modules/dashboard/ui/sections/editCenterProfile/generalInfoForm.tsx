"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import moment from "jalali-moment";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import _ from "lodash";

import { DayValue, utils } from "@hassanmojab/react-modern-calendar-datepicker";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { numberCheck } from "@/lib/numberCheck";
import { getUserDetail } from "@/common/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { DatePickerUI } from "@/common/ui/datePickerUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useEditCenterProfileCtx } from "../../context/editCenterProfile";
import { editCenterGeneralInfo } from "@/modules/dashboard/services";
import { useAbortableSubmit } from "@/hooks/useAbortableSumbit";

import { CenterGeneralInfoSchema } from "@/constants/schemas";
import { User } from "@/constants/enums/user";
import { ICONS } from "@/constants/icons";

const today = utils("fa").getToday();

export const GeneralInfoForm = () => {
  const { userInfo, dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditCenterProfileCtx();
  const {
    control,
    formState: { isDirty },
    handleSubmit,
    setValue,
    watch,
  } = useForm<z.infer<typeof CenterGeneralInfoSchema>>({
    defaultValues: {
      address: "",
      bio: "",
      description: "",
      email: "",
      faxNumber: "",
      phone: [],
      phoneNumber: "",
      webSite: "",
      dateOfEstablishment: null,
    },
    resolver: zodResolver(CenterGeneralInfoSchema),
  });
  const router = useRouter();

  const phoneArray = watch("phone");
  const [currentPhone, setCurrentPhone] = useState("");
  const [phoneFieldError, setPhoneFieldError] = useState("");

  const handleAddPhone = () => {
    if (!phoneArray) return;
    const exist = phoneArray.find((p) => p === currentPhone);
    if (!exist) {
      setValue("phone", [...(phoneArray || []), currentPhone]);
      return setCurrentPhone("");
    }

    return setPhoneFieldError("این شماره قبلاً به لیست اضافه شده است");
  };

  const handleRemovePhone = (phone: string) => {
    if (!phoneArray) return;
    const filteredArray = phoneArray.filter((p) => p !== phone);

    setValue("phone", filteredArray);
  };

  const { onSubmit } = useAbortableSubmit(
    async (values: z.infer<typeof CenterGeneralInfoSchema>) => {
      if (!userInfo || userInfo.userType !== User.Center)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );
      if (!isDirty) return;

      let dateOfEstablishment: string | undefined = undefined;
      if (values.dateOfEstablishment) {
        const { year, month, day } = values.dateOfEstablishment!;

        dateOfEstablishment = moment(
          `${year}/${month}/${day}`,
          "jYYYY/jM/jD"
        ).format("YYYY-MM-DD");
      }

      const res = await editCenterGeneralInfo({
        centerId: userInfo.user.id,
        address: values.address ? values.address : undefined,
        bio: values.bio ? values.bio : undefined,
        description: values.description ? values.description : undefined,
        email: values.email ? values.email : undefined,
        faxNumber: values.faxNumber ? values.faxNumber : undefined,
        phone: values.phone?.length ? values.phone : undefined,
        phoneNumber: values.phoneNumber ? values.phoneNumber : undefined,
        webSite: values.webSite ? values.webSite : undefined,
        dateOfEstablishment,
      });
      if (!res) return null;

      const { message } = res;
      const userDetail = await getUserDetail();
      if (!userDetail) return null;

      const { data } = userDetail;

      dispatchUserInfo(data);

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);
    },
    (error) => {
      console.log("ERROR_IN_SUBMITTING_CENTER_GENERAL_INFO_UPDATE", error);
    },
    (isPending) => setIsLoading(isPending)
  );

  useEffect(() => {
    if (!userInfo || userInfo.userType !== User.Center) return;

    const { user } = userInfo;
    setValue("address", user.address || "");
    setValue("bio", user.bio || "");
    setValue("description", user.description || "");
    setValue("email", user.email || "");
    setValue("faxNumber", user.faxNumber || "");
    setValue("phone", user.phone || []);
    setValue("phoneNumber", user.phoneNumber || "");
    setValue("webSite", user.webSite || "");
    if (user.dateOfEstablishment) {
      if (user.dateOfEstablishment.startsWith("0001")) return;

      const jMoment = moment.utc(user.dateOfEstablishment).locale("fa");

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
  }, [userInfo]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="relative h-full pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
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
          name="phoneNumber"
          render={({ field }) => (
            <TextFieldUI {...field} disabled={isLoading} label="موبایل" />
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
              placeholder="تاریخ استقرار"
            />
          )}
        />

        <div className="md:col-span-2 lg:col-span-3 xl:col-span-2 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="relative">
              <TextFieldUI
                value={currentPhone}
                label="تلفن"
                inputProps={{
                  maxLength: 11,
                }}
                onChange={(v) => {
                  numberCheck(v, setCurrentPhone);
                  setPhoneFieldError("");
                }}
              />
              <button
                disabled={currentPhone.length !== 11 || isLoading}
                type="button"
                className="cursor-pointer absolute left-2 top-1/2 -translate-y-1/2 text-green-600 hover:text-green-500 disabled:text-gray-300 disabled:hover:text-gray-300 transition-colors duration-300"
                onClick={handleAddPhone}
              >
                <ICONS.Add />
              </button>
            </div>
            {!!phoneFieldError && (
              <p className="text-rose-600 mr-1">{phoneFieldError}</p>
            )}
          </div>
          <div className="w-full overflow-x-auto flex flex-nowrap items-center gap-2 border border-gray-400 rounded-sm lg:col-span-2 xl:col-span-1 min-h-10 max-h-fit px-2">
            {phoneArray?.map((phone) => (
              <div
                key={phone}
                className="relative w-[150px] px-2 py-1 rounded-sm flex items-center bg-gray-100 h-fit"
              >
                <p className="text-center text-sm w-full pl-6">{phone}</p>
                <button
                  type="button"
                  onClick={() => handleRemovePhone(phone)}
                  className="cursor-pointer absolute left-2 top-1/2 -translate-y-1/2 text-rose-600 hover:text-rose-500 transition-colors duration-300"
                >
                  <ICONS.Close className="size-5" />
                </button>
              </div>
            ))}
          </div>
        </div>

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
      <div className="absolute bottom-5 right-1/2 translate-1/2 flex justify-center items-center gap-2">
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
