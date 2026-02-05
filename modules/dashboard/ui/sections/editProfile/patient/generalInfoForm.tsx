"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import moment from "jalali-moment";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import _ from "lodash";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { editPatientProfile } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";
import { getInsurnacesSelectList, getUserDetail } from "@/common/services";

import { TextFieldUI } from "@/common/ui/textFieldUI";
import { DatePickerUI } from "@/common/ui/datePickerUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { ErrorMessage } from "@hookform/error-message";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { FileUploadUI } from "@/common/ui/fileUploadUI";

import { useEditProfileCtx } from "../../../context/editProfile";

import { EditPatientProfileSchema } from "@/constants/schemas";
import { User } from "@/constants/enums";
import { FileUploadType } from "@/constants/enums";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";
import { DayValue } from "@hassanmojab/react-modern-calendar-datepicker";

interface GeneralInfoProps {
  patientInfo: {
    firstName: string;
    lastName: string;
    nationalCode: string;
    mobile: string | null;
    email: string | null;
    userName: string;
    birthDay: string | null;
    picture: string | null;
    supplementInsuranceId: number | null;
    insuranceId: number | null;
  };
  getUserInfo: () => void;
}

export const GeneralInfoForm = ({
  patientInfo,
  getUserInfo,
}: GeneralInfoProps) => {
  const { userInfo, dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditProfileCtx();
  const {
    control,
    formState: { errors, isDirty },
    handleSubmit,
    setValue,
  } = useForm<z.infer<typeof EditPatientProfileSchema>>({
    defaultValues: {
      firstName: "",
      lastName: "",
      nationalCode: "",
      mobile: "",
      email: "",
      userName: "",
      birthDay: null,
      picture: "",
      insurance: null,
      supplementInsurance: null,
    },
    resolver: zodResolver(EditPatientProfileSchema),
  });
  const router = useRouter();

  console.log({ errors });
  const [insuranceOptions, setInsuranceOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);
  const [supplementInsuranceOptions, setSupplementInsuranceOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const loadInsuranceOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const data = await getInsurnacesSelectList(
      {
        Q: params.searchedValue,
        IsBaseInsurance: true,
        PageNumber: params.PageNumber,
        PageSize: 50,
      },
      { signal }
    );

    if (!data) return;

    const options = data.list.map((item) => ({
      label: item.name,
      value: item.id,
    }));

    setInsuranceOptions((prev) =>
      params.PageNumber === 1 ? [...options] : [...prev, ...options]
    );

    return data;
  };

  const loadSupplementInsuranceOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const data = await getInsurnacesSelectList(
      {
        Q: params.searchedValue,
        IsBaseInsurance: false,
        PageNumber: params.PageNumber,
        PageSize: 50,
      },
      { signal }
    );

    if (!data) return;

    const options = data.list.map((item) => ({
      label: item.name,
      value: item.id,
    }));

    setSupplementInsuranceOptions((prev) =>
      params.PageNumber === 1 ? [...options] : [...prev, ...options]
    );

    return data;
  };

  const { onSubmit } = useAbortableCall(
    async (values: z.infer<typeof EditPatientProfileSchema>, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Patient],
        userInfo?.userRoles
      );

      if (!hasAccess) {
        console.error(message);
        return null;
      }
      if (!isDirty) return;

      let birthDay: string | undefined;
      let picture: string | undefined;
      let pictureExtension: string | undefined;

      if (values.picture) {
        if (typeof values.picture !== "string") {
          picture = values.picture.base64;
          pictureExtension =
            `.${values.picture.path.split(".").pop()?.toLocaleLowerCase()}` ||
            ".png";
        }
      }
      if (values.birthDay) {
        const { year, month, day } = values.birthDay!;

        birthDay = moment(`${year}/${month}/${day}`, "jYYYY/jM/jD").format(
          "YYYY-MM-DD"
        );
      }

      const res = await editPatientProfile(
        {
          id: userInfo!.user.personalInfo.customId,
          firstName: values.firstName,
          lastName: values.lastName,
          mobile: values.mobile ?? undefined,
          nationalCode: values.nationalCode,
          email: values.email ?? undefined,
          insuranceId: values.insurance ?? undefined,
          supplementInsuranceId: values.supplementInsurance ?? undefined,
          birthDay,
          picture,
          pictureExtension,
        },
        { signal }
      );
      if (!res) return null;

      return res.message;
    },
    async (message) => {
      if (typeof message === "string") toast.success(message);

      getUserInfo();

      const data = await getUserDetail({});
      if (!data) return;

      dispatchUserInfo(data);
    },
    (error) => {
      console.log("ERROR_IN_SUBMITTING_CENTER_GENERAL_INFO_UPDATE", error);
    },
    (isLoading) => setIsLoading(isLoading)
  );

  useEffect(() => {
    setValue("firstName", patientInfo.firstName || "");
    setValue("lastName", patientInfo.lastName || "");
    setValue("nationalCode", patientInfo.nationalCode || "");
    setValue("mobile", !!patientInfo.mobile ? patientInfo.mobile : undefined);
    setValue("email", !!patientInfo.email ? patientInfo.email : undefined);
    setValue("userName", patientInfo.userName || "");
    setValue("insurance", patientInfo.insuranceId || null);
    setValue("supplementInsurance", patientInfo.supplementInsuranceId || null);
    if (patientInfo.birthDay) {
      if (patientInfo.birthDay.startsWith("0001")) return;

      const jMoment = moment.utc(patientInfo.birthDay).locale("fa");

      if (!jMoment.isValid()) {
        return;
      }
      const [year, month, day] = jMoment
        .format("jYYYY-jM-jD")
        .split("-")
        .map(Number);

      const jalaliDate = { year, month, day } as DayValue;

      setValue("birthDay", jalaliDate);
    }
    setValue("picture", patientInfo.picture || "");
  }, []);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="relative h-full pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <div className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4">
          <div className="!space-y-1">
            <Controller
              control={control}
              name="picture"
              render={({ field }) => (
                <FileUploadUI
                  {...field}
                  disabled={isLoading}
                  fileUploadType={FileUploadType.Profile}
                  className="p-6 text-center w-full max-w-xs lg:max-w-sm cursor-pointer min-h-[200px] flex items-center justify-center border-2 border-dashed animate- border-gray-400 text-gray-400 hover:text-blue-500 hover:border-blue-500 transition-colors duration-200 rounded-md"
                  fileWrapperClassName="w-fit flex flex-col justify-center"
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="picture"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>
        </div>

        <div className="!space-y-1">
          <Controller
            control={control}
            name="userName"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                disabled
                label="نام کاربری"
                autoComplete="userName"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="userName"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="space-y-2">
          <Controller
            control={control}
            name="firstName"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                disabled={isLoading}
                label="نام"
                autoComplete="firstName"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="firstName"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="space-y-2">
          <Controller
            control={control}
            name="lastName"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                disabled={isLoading}
                autoComplete="lastName"
                label="نام خانوادگی"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="lastName"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div className="space-y-2">
          <Controller
            control={control}
            name="mobile"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                disabled={isLoading}
                label="تلفن همراه"
                autoComplete="mobile"
                slotProps={{
                  htmlInput: {
                    minLength: 11,
                    maxLength: 11,
                  },
                }}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="mobile"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="space-y-2">
          <Controller
            control={control}
            name="nationalCode"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                disabled={true}
                autoComplete="nationalCode"
                label="کد ملی"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="nationalCode"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="space-y-2">
          <Controller
            control={control}
            name="insurance"
            render={({ field }) => (
              <AutocompleteCustom
                {...field}
                label="بیمه"
                selectOption={insuranceOptions}
                value={
                  insuranceOptions.find((o) => o.value === field.value) || null
                }
                onChange={(o) => field.onChange(o ? o.value : 0)}
                onLoadMore={loadInsuranceOptions}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="insurance"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="space-y-2">
          <Controller
            control={control}
            name="supplementInsurance"
            render={({ field }) => (
              <AutocompleteCustom
                {...field}
                label="بیمه تکمیلی"
                selectOption={supplementInsuranceOptions}
                value={
                  supplementInsuranceOptions.find(
                    (o) => o.value === field.value
                  ) || null
                }
                onChange={(o) => field.onChange(o ? o.value : 0)}
                onLoadMore={loadSupplementInsuranceOptions}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="supplementInsurance"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="space-y-2">
          <Controller
            control={control}
            name="birthDay"
            render={({ field }) => (
              <DatePickerUI
                {...field}
                placeholder="تاریخ تولد"
                fullWidth
                mode="single"
                disabled={isLoading}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="birthDay"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div className="space-y-2">
          <Controller
            control={control}
            name="email"
            render={({ field }) => (
              <TextFieldUI
                {...field}
                label="ایمیل"
                fullWidth
                disabled={isLoading}
                autoComplete="mobile"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="email"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
      </div>
      <div className="absolute bottom-5 right-1/2 translate-1/2 flex justify-center items-center gap-2">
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
