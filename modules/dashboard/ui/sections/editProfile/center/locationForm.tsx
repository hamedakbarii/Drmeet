"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import {
  editCenterLocation,
  getIranCities,
} from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { MapUI } from "@/common/ui/map";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useEditProfileCtx } from "../../../context/editProfile";

import { User } from "@/constants/enums";
import { LatLngExpression } from "leaflet";
import { LocationSchema } from "@/constants/schemas";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";

interface LocationFormProps {
  coordination: {
    lat: number;
    lng: number;
  };
  cityName: string | null;
  cityId: number | null;
  region: string | null;
  getUserInfo: () => void;
}

export const LocationForm = ({
  coordination,
  cityName,
  cityId,
  region,
  getUserInfo,
}: LocationFormProps) => {
  const router = useRouter();
  const { userInfo } = useAppLocalStorageStore((s) => s);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditProfileCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<z.infer<typeof LocationSchema>>({
    defaultValues: {
      city: cityId || 0,
      region: region || "",
    },
    resolver: zodResolver(LocationSchema),
  });

  const location = useRef<LatLngExpression | null>(null);
  const [cityOptions, setCityOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >(cityId ? [{ label: cityName || "", value: cityId || 0 }] : []);

  const { onSubmit } = useAbortableCall(
    async (values: z.infer<typeof LocationSchema>, { signal }) => {
      if (
        !workPlace ||
        !workPlace.centerId ||
        !userInfo ||
        !userInfo.userRoles.includes(User.Center)
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      if (!location || !location.current) return;

      if (!("lat" in location.current)) return;

      const { centerId } = workPlace;
      const res = await editCenterLocation(
        {
          centerId,
          location: {
            latitude: location.current.lat,
            longitude: location.current.lng,
          },
          cityId: values.city,
          region: values.region,
        },
        {
          signal,
        }
      );

      if (!res) return;

      const { message } = res;
      getUserInfo();

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);
    },
    (error) => console.log(error),
    (isPending) => setIsLoading(isPending)
  );

  const loadCities = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const data = await getIranCities(
      {
        Title: params.searchedValue,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal }
    );

    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.name,
      value: d.id,
    }));

    setCityOptions((prev) => {
      const map = new Map<number, ICustomAutoCompleteOptions<string, number>>();

      prev.forEach((opt) => map.set(opt.value, opt));

      newOptions.forEach((opt) => map.set(opt.value, opt));

      return Array.from(map.values());
    });

    return data;
  };

  if (!userInfo || !userInfo.userRoles.includes(User.Center)) return;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col h-[780px] gap-5 relative"
    >
      <MapUI
        coordination={coordination}
        onChange={(cords) => {
          if (!cords) return;
          location.current = cords;
        }}
        showLocationControlButton
      />

      <div className="w-full max-w-lg flex flex-wrap sm:flex-nowrap justify-center sm:justify-start items-center gap-3">
        <div className="space-y-1 w-full sm:w-1/3">
          <Controller
            control={control}
            name="city"
            render={({ field }) => (
              <AutocompleteCustom
                {...field}
                fullWidth
                label="شهر"
                selectOption={cityOptions}
                value={
                  (field.value
                    ? cityOptions.find((o) => o.value === field.value)
                    : null) || null
                }
                onChange={(o) => field.onChange(o ? o.value : null)}
                onLoadMore={loadCities}
              />
            )}
          />
          <ErrorMessage
            name="city"
            errors={errors}
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div className="space-y-1 w-full sm:w-2/3">
          <Controller
            control={control}
            name="region"
            render={({ field }) => <TextFieldUI {...field} label="منطقه" />}
          />
          <ErrorMessage
            name="region"
            errors={errors}
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
      </div>

      <div className="flex justify-center items-center gap-2">
        <ButtonUI
          loading={isLoading}
          type="submit"
          color="primary"
          className="!text-base !px-7 !py-1"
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
