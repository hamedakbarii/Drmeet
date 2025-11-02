"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";

import { getUserDetail } from "../services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppCookieStore } from "../providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "../providers/localStorageStoreProvider";
import { DialogUI } from "./dialogUI";
import { AutocompleteCustom } from "./autoCompleteUI";
import { ButtonUI } from "./buttonUI";

import { ICustomAutoCompleteOptions } from "./autoCompleteUI";
import { IUserLabel, User, UserLabel } from "@/constants/enums/user";
import { WorkPlaceSchema } from "@/constants/schemas";
import { IGetUserDetailResponse } from "../services/models/IGetUserDetailResponse";
import { ICONS } from "@/constants/icons";
import { CenterTypes } from "@/constants/enums/centerTypes";

interface WorkPlaceModalProps {
  redirect?: boolean;
  userType?: User | null;
  centerId?: number | null;
  centerType?: CenterTypes | null;
  departmentId?: number | null;
  onClose: () => void;
}

export const WorkPlaceModal = ({
  redirect,
  userType,
  centerId,
  centerType,
  departmentId,
  onClose,
}: WorkPlaceModalProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { userInfo, dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const { dispatchWorkPlace } = useAppCookieStore((s) => s);
  const {
    control,
    formState: { errors },
    setValue,
    handleSubmit,
  } = useForm<z.infer<typeof WorkPlaceSchema>>({
    defaultValues: {
      userType: userType ?? User.Center,
      center: centerId ?? 0,
      department: departmentId ?? null,
    },
    resolver: zodResolver(WorkPlaceSchema),
  });

  const [userRolesOptions, setUserRolesOptions] = useState<
    ICustomAutoCompleteOptions<IUserLabel, User>[]
  >([]);
  const [centerOptions, setCenterOptions] = useState<
    ICustomAutoCompleteOptions<string, number, CenterTypes>[]
  >([]);
  const [departmentOptions, setDepartmentOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const handleClose = () => {
    onClose();
  };

  const handleRedirect = () => {
    if (!redirect) return handleClose();

    const redirectUrl = decodeURIComponent(
      searchParams.get("redirectUrl") ?? ""
    );

    if (!redirectUrl) return router.replace("/dashboard");
    else return router.replace(redirectUrl);
  };

  const { isPending, onSubmit: loadUserData } =
    useAbortableCall<IGetUserDetailResponse | null>(
      async ({ signal }) => {
        const res = await getUserDetail({
          signal,
        });

        if (!res || !res.data) return null;

        const { data } = res;
        return data;
      },
      (data) => {
        if (!data) return;

        dispatchUserInfo(data);
        const { user, userRoles } = data;
        const userRolesOptions =
          userRoles.map((r) => ({
            label: UserLabel[r],
            value: r,
          })) || [];

        setValue("userType", userType ?? userRoles[0]);
        setUserRolesOptions(userRolesOptions);

        if (!user.centersInfo) return;

        const centerOptions =
          user.centersInfo.map((c) => ({
            label: c.name,
            value: c.id,
            extraData: c.type,
          })) || [];

        setValue("center", centerId ?? centerOptions[0]?.value ?? undefined);
        setValue(
          "centerType",
          centerType ?? centerOptions[0]?.extraData ?? undefined
        );
        setCenterOptions(centerOptions);

        const departmentOptions =
          user.centersInfo
            .flatMap((c) => c.departmentsInfo)
            .map((d) => ({
              label: d?.name || "",
              value: d?.id || 0,
            })) || [];
        setDepartmentOptions(departmentOptions);
        setValue(
          "department",
          departmentId ?? departmentOptions[0]?.value ?? undefined
        );
      }
    );

  const onSubmit = async (values: z.infer<typeof WorkPlaceSchema>) => {
    const workPlace = {
      userType: values.userType,
      centerId: values.center,
      centerType: values.centerType,
      departmentId: values.department ?? null,
    };
    dispatchWorkPlace(workPlace);

    handleRedirect();
  };

  useEffect(() => {
    loadUserData();
  }, []);

  useEffect(() => {
    if (userInfo && userInfo.user.centersInfo?.length === 0 && redirect) {
      const workPlace = {
        userType: userInfo.userRoles[0],
        centerId: null,
        centerType: null,
        departmentId: null,
      };

      dispatchWorkPlace(workPlace);
      handleRedirect();
    }
  }, [userInfo]);

  return (
    <DialogUI open title="انتخاب محل کار" onClose={handleClose} maxWidth="xs">
      {isPending ? (
        <div className="min-h-[200px] flex items-center justify-center">
          <ICONS.Loader className="size-8 animate-spin" />
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
          {userRolesOptions.length > 0 && (
            <div className="space-y-1">
              <Controller
                control={control}
                name="userType"
                render={({ field }) => (
                  <AutocompleteCustom
                    {...field}
                    label="نقش"
                    selectOption={userRolesOptions}
                    value={
                      userRolesOptions.find((o) => o.value === field.value) ??
                      null
                    }
                    onChange={(o) => field.onChange(o ? o.value : 0)}
                  />
                )}
              />
              <ErrorMessage
                name="userType"
                errors={errors}
                render={({ message }) => (
                  <p className="text-rose-500 text-sm">{message}</p>
                )}
              />
            </div>
          )}
          {centerOptions.length > 0 && (
            <div className="space-y-1">
              <Controller
                control={control}
                name="center"
                render={({ field }) => (
                  <AutocompleteCustom
                    {...field}
                    label="مرکز"
                    selectOption={centerOptions}
                    value={
                      centerOptions.find((o) => o.value === field.value) ?? null
                    }
                    onChange={(o) => {
                      if (!o) {
                        field.onChange(0);
                        setValue("centerType", null);
                      } else {
                        field.onChange(o.value);
                        setValue("centerType", o.extraData ?? null);
                      }
                    }}
                  />
                )}
              />
              <ErrorMessage
                name="center"
                errors={errors}
                render={({ message }) => (
                  <p className="text-rose-500 text-sm">{message}</p>
                )}
              />
            </div>
          )}

          {departmentOptions.length > 0 && (
            <div className="space-y-1">
              <Controller
                control={control}
                name="department"
                render={({ field }) => (
                  <AutocompleteCustom
                    {...field}
                    label="بخش"
                    selectOption={departmentOptions}
                    value={
                      departmentOptions.find((o) => o.value === field.value) ??
                      null
                    }
                    onChange={(o) => field.onChange(o ? o.value : 0)}
                  />
                )}
              />
              <ErrorMessage
                name="department"
                errors={errors}
                render={({ message }) => (
                  <p className="text-rose-500 text-sm">{message}</p>
                )}
              />
            </div>
          )}

          <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
            <ButtonUI
              loading={isPending}
              type="submit"
              color="secondary"
              className="!text-base !px-7 !py-1"
              onClick={handleSubmit(onSubmit)}
            >
              ثبت
            </ButtonUI>
            <ButtonUI
              disabled={isPending}
              color="error"
              onClick={handleClose}
              className="!text-base !px-7 !py-1"
            >
              لغو
            </ButtonUI>
          </div>
        </form>
      )}
    </DialogUI>
  );
};
