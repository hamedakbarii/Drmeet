"use client";

import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { useMemo, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";

import { wait } from "@/lib/wait";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { EditDoctorProfileSchema } from "@/constants/schemas";
import { ErrorMessage } from "@hookform/error-message";
import { ImageUploadUI } from "@/common/ui/imageUploadUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { getCenters } from "@/common/services";
import { FileUploadType } from "@/constants/enums/fileUploadType";
import { ISelectListParams } from "@/constants/types";

export const DoctorEditProfileSection = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    data: { centers },
    dispatchCenters,
  } = useAppLocalStorageStore((s) => s);

  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    reset,
  } = useForm();
  // {
  //   defaultValues: {
  //     firstName: user?.personalInfo?.firstName || "",
  //     lastName: user?.personalInfo?.lastName || "",
  //     picture: null,
  //     password: null,
  //     bio: user?.personalInfo?.bio || "",
  //     birthDate: user?.personalInfo?.birthDate || "",
  //     centerId: null,
  //     cityId: null,
  //     description: null,
  //     email: null,
  //     expertise: "",
  //     fatherName: null,
  //     numberOfMedicalSystem: null,
  //     over15YearsOfExperience: false,
  //     provinceId: null,
  //     region: null,
  //     webSite: null,
  //     inPerson: false,
  //     isVideoConsultation: false,
  //     isPhoneConsultation: false,
  //   },
  //   resolver: zodResolver(EditDoctorProfileSchema),
  // }
  const [isPending, startTransition] = useTransition();
  const controller = new AbortController();

  const onSubmit = async (values: z.infer<typeof EditDoctorProfileSchema>) => {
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

  const loadExpertiseOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const data = await getCenters(
      {
        Q: params.searchedValue,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal }
    );

    if (!data) return;

    dispatchCenters(data.list);

    return data;
  };

  const expertisesOptions = useMemo(() => {
    if (!centers) return [];

    return centers.map((c) => ({ label: c.name, value: c.id.toString() }));
  }, [centers]);

  return (
    <form
      // onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
    >
      <div className="space-y-2 col-span-3">
        <Controller
          control={control}
          name="picture"
          render={({ field }) => (
            <ImageUploadUI
              {...field}
              disabled={isPending}
              fileUploadType={FileUploadType.Profile}
            />
          )}
        />
      </div>
      <div className="space-y-2">
        <Controller
          control={control}
          name="firstName"
          render={({ field }) => (
            <TextFieldUI {...field} disabled={isPending} required label="نام" />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="firstName"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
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
              disabled={isPending}
              required
              label="نام خانوادگی"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="lastName"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </div>
      <div className="space-y-2">
        <Controller
          control={control}
          name="expertise"
          render={({ field }) => (
            <AutocompleteCustom
              {...field}
              disabled={isPending}
              selectOption={[]}
              label="تخصص"
              requierd
              value={
                expertisesOptions.find((o) => o.value === field.value) || null
              }
              onLoadMore={loadExpertiseOptions}
              onChange={(o) => field.onChange(o ? o.value : "")}
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="expertise"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </div>
      <div className="space-y-2">
        <Controller
          control={control}
          name="fatherName"
          render={({ field }) => (
            <TextFieldUI {...field} label="نام پدر" disabled={isPending} />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="fatherName"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </div>
      <div className="space-y-2">
        <Controller
          control={control}
          name="bio"
          render={({ field }) => (
            <TextFieldUI {...field} label="نام پدر" disabled={isPending} />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="bio"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </div>
    </form>
  );
};
