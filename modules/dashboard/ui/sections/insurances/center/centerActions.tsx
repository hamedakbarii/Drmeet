"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import {
  editCenterBaseInsurance,
  editCenterSupplementalInsurances,
} from "../../../../services";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useCenterInsurancesCtx } from "../../../context/insurances/centerInsurancesCtx";
import { AdminInsurancesProvider } from "../../../context/insurances";
import { AddInsurance } from "./addInsurance";

import { ICONS } from "@/constants/icons";
import { User } from "@/constants/enums/user";
import { Status } from "@/constants/enums/status";

export const CenterActions = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: {
      isLoading,
      selectedCenterInsurance,
      centerInsurancesList,
      isBaseInsurance,
    },
    actions: { setSelectedCenterInsurance },
    handlers: { getInsurancesList },
  } = useCenterInsurancesCtx();

  const [actions, setActions] = useState({
    add: false,
  });
  const confirm = useConfirm();

  const onDelete = async () => {
    if (
      !workPlace ||
      !workPlace.centerId ||
      !userInfo ||
      !userInfo.userRoles.includes(User.Center)
    )
      return console.error(
        "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
      );

    if (!selectedCenterInsurance || !centerInsurancesList) return;

    const { centerId } = workPlace;
    const newList = centerInsurancesList.list
      .filter((item) => item.id !== selectedCenterInsurance.id)
      .map((s) => s.id);

    if (isBaseInsurance === Status.Active) {
      const res = await editCenterBaseInsurance({
        centerId,
        contractedBasicInsurancesId: newList,
      });
      if (!res) return;

      const { message } = res;
      toast.success(message);
    }
    if (isBaseInsurance === Status.DeActive) {
      const res = await editCenterSupplementalInsurances({
        centerId,
        contractedSupplementalInsurancesId: newList,
      });
      if (!res) return;

      const { message } = res;
      toast.success(message);
    }

    getInsurancesList();
    return setSelectedCenterInsurance(null);
  };

  const handleRemove = async () => {
    if (!selectedCenterInsurance) return;

    await confirm({
      description: "آیا از حذف این بیمه مطمئنید؟",
    }).then(async () => {
      await onDelete();
    });
  };

  const actionButtons = [
    {
      label: "افزودن",
      icon: (
        <ICONS.Add className={cn("size-5", !isLoading && "text-green-600")} />
      ),
      onClick: () => setActions((prev) => ({ ...prev, add: true })),
      disabled: isLoading,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn(
            "size-5",
            selectedCenterInsurance && !isLoading && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedCenterInsurance || isLoading,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: () => getInsurancesList(true),
      disabled: isLoading,
    },
  ];

  return (
    <div className="flex items-center gap-2">
      {actionButtons.map((a) => (
        <ButtonUI
          key={a.label}
          disabled={a.disabled}
          onClick={a.onClick}
          className="!min-w-fit !p-1.5 !bg-transparent disabled:!bg-gray-300/50 opacity-60 hover:opacity-100 !border !border-gray-300 !shadow-sm"
        >
          <TooltipUI title={a.label} placement="bottom">
            {a.icon}
          </TooltipUI>
        </ButtonUI>
      ))}

      {actions.add && (
        <AdminInsurancesProvider>
          <AddInsurance
            onClose={() => {
              setActions((prev) => ({
                ...prev,
                add: false,
              }));
              setSelectedCenterInsurance(null);
            }}
          />
        </AdminInsurancesProvider>
      )}
    </div>
  );
};
