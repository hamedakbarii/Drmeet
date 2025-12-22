"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import qs from "query-string";

import { getUserDetail } from "../services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";

import { useAppCookieStore } from "../providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "../providers/localStorageStoreProvider";
import { DialogUI } from "./dialogUI";
import { AutocompleteCustom } from "./autoCompleteUI";
import { ButtonUI } from "./buttonUI";

import { ICustomAutoCompleteOptions } from "./autoCompleteUI";
import { IUserLabelFa, User, UserLabelFa } from "@/constants/enums/user";
import { WorkPlaceSchema } from "@/constants/schemas";
import { IGetUserDetailResponse } from "../services/models/IGetUserDetailResponse";
import { ICONS } from "@/constants/icons";
import { CenterOwnershipTypes } from "@/constants/enums/centerOwnershipTypes";

interface WorkPlaceModalProps {
  redirect?: boolean;
  userType?: User | null;
  centerId?: number | null;
  onClose: () => void;
}

export const WorkPlaceModal = ({
  redirect,
  userType,
  centerId,
  onClose,
}: WorkPlaceModalProps) => {
  const router = useRouter();
  const searchParams = useGetAllSearchParams();
  const { dispatchUserInfo, revalidateCenterSettings } =
    useAppLocalStorageStore((s) => s);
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
    },
    resolver: zodResolver(WorkPlaceSchema),
  });
  const [isNavigating, startTransition] = useTransition();

  const [userRolesOptions, setUserRolesOptions] = useState<
    ICustomAutoCompleteOptions<IUserLabelFa, User>[]
  >([]);
  const [centerOptions, setCenterOptions] = useState<
    ICustomAutoCompleteOptions<string, number, CenterOwnershipTypes>[]
  >([]);
  const [showModal, setShowModal] = useState<boolean>(false);

  const handleClose = () => {
    onClose();
  };

  const handleRedirect = () => {
    startTransition(() => {
      if (!redirect) return handleClose();

      let redirectUrl = searchParams.redirectUrl ?? "/dashboard";

      const { redirectUrl: _, ...restParams } = searchParams;

      const parsed = qs.parseUrl(redirectUrl);

      const mergedParams = { ...parsed.query, ...restParams };

      const fullUrl = qs.stringifyUrl({
        url: parsed.url,
        query: mergedParams,
      });

      router.replace(fullUrl);
    });
  };

  const { isPending, onSubmit: loadUserData } =
    useAbortableCall<IGetUserDetailResponse | null>(
      async ({ signal }) => {
        const res = await getUserDetail({}, { signal });
        if (!res || !res.data) return null;
        return res.data;
      },
      (data) => {
        if (!data) return;

        dispatchUserInfo(data);

        const { user, userRoles } = data;
        const hasMultipleRoles = userRoles.length > 1;
        const hasCenters = (user.centersInfo ?? []).length > 0;

        // If only 1 role and no centers, skip modal and redirect
        if (!hasMultipleRoles && !hasCenters) {
          dispatchWorkPlace({
            userType: userRoles[0],
            centerId: null,
            centerType: null,
          });
          handleRedirect();
          return;
        }

        // Otherwise, show modal
        setShowModal(true);

        // Populate form
        const userRolesOptions =
          userRoles.map((r) => ({
            label: UserLabelFa[r],
            value: r,
          })) || [];

        setValue("userType", userRoles[0]);
        setUserRolesOptions(userRolesOptions);

        if (hasCenters) {
          const centerOptions = user.centersInfo?.map((c) => ({
            label: c.name,
            value: c.id,
            extraData: c.type,
          }));
          if (!centerOptions) return;

          setValue("center", centerOptions[0]?.value ?? undefined);
          setValue("centerType", centerOptions[0]?.extraData ?? undefined);
          setCenterOptions(centerOptions);
        }
      }
    );

  useEffect(() => {
    loadUserData();
  }, []);

  const { isPending: isLoading, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof WorkPlaceSchema>) => {
      const workPlace = {
        userType: values.userType,
        centerId: values.center,
        centerType: values.centerType,
      };
      dispatchWorkPlace(workPlace);
      await revalidateCenterSettings(values.center);

      handleRedirect();
    }
  );

  if (!showModal) return null;

  const disabled = isLoading || isPending || isNavigating;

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
                    disabled={disabled}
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
                    disabled={disabled}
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

          <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
            <ButtonUI
              disabled={disabled}
              type="submit"
              color="secondary"
              className="!text-base !px-7 !py-1"
              onClick={handleSubmit(onSubmit)}
            >
              ثبت
            </ButtonUI>
            <ButtonUI
              disabled={disabled}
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
