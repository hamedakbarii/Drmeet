"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import {
  deleteInsurance,
  editCenterBaseInsurance,
  editCenterSupplementalInsurances,
} from "../../../services";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useInsurancesCtx } from "../../context/insurances";
import { AddInsurance } from "./addInsurance";
import { EditInsurance } from "./editInsurance";

import { ICONS } from "@/constants/icons";
import { User } from "@/constants/enums/user";
import { Status } from "@/constants/enums/status";

export const Actions = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: {
      isLoading,
      selectedInsurance,
      insurance,
      centetInsuranceList,
      isBaseInsurance,
    },
    actions: { setSelectedInsurance, setInsurance },
    handlers: {
      getInsurancesListByAdmin,
      getInsurancesListByCenter,
      getInsurance,
    },
  } = useInsurancesCtx();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const confirm = useConfirm();

  const handleReset = () => {
    if (!userInfo) return;

    switch (userInfo.userType) {
      case User.Admin:
        return getInsurancesListByAdmin({
          reset: true,
        });
      case User.Center:
        return getInsurancesListByCenter({
          reset: true,
        });
    }
  };

  const onDelete = async () => {
    if (!userInfo) return;

    switch (userInfo.userType) {
      case User.Admin: {
        if (!selectedInsurance) return;

        const res = await deleteInsurance(selectedInsurance.id);
        if (!res) return;

        const { message } = res;
        toast.success(message);
        getInsurancesListByAdmin({});
        return setSelectedInsurance(null);
      }

      case User.Center: {
        if (!selectedInsurance || !centetInsuranceList) return;

        const newList = centetInsuranceList.list
          .filter((item) => item.id !== selectedInsurance.id)
          .map((s) => s.id);

        if (isBaseInsurance === Status.Active) {
          const res = await editCenterBaseInsurance({
            centerId: userInfo.user.id,
            contractedBasicInsurancesId: newList,
          });
          if (!res) return;

          const { message } = res;
          toast.success(message);
        }
        if (isBaseInsurance === Status.DeActive) {
          const res = await editCenterSupplementalInsurances({
            centerId: userInfo.user.id,
            contractedSupplementalInsurancesId: newList,
          });
          if (!res) return;

          const { message } = res;
          toast.success(message);
        }

        getInsurancesListByCenter({});
        return setSelectedInsurance(null);
      }
    }
  };

  const handleRemove = async () => {
    if (!selectedInsurance) return;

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
            selectedInsurance && !isLoading && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedInsurance || isLoading,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: handleReset,
      disabled: isLoading,
    },
  ];

  if (userInfo && userInfo.userType === User.Admin)
    actionButtons.splice(1, 0, {
      label: "ویرایش",
      icon: (
        <ICONS.Edit
          className={cn(
            "size-5",
            selectedInsurance && !isLoading && "text-sky-600"
          )}
        />
      ),
      onClick: () => {
        setActions((prev) => ({ ...prev, edit: true }));
        getInsurance();
      },
      disabled: !selectedInsurance || isLoading,
    });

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
        <AddInsurance
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
            setSelectedInsurance(null);
          }}
        />
      )}

      {actions.edit && insurance && (
        <EditInsurance
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setSelectedInsurance(null);
            setInsurance(null);
          }}
        />
      )}
    </div>
  );
};