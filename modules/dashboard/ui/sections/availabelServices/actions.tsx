"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { editCenterServices } from "../../../services";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { useAvailableServicesCtx } from "../../context/availableServices";
import { AddService } from "./addService";
import { EditService } from "./editService";

import { ICONS } from "@/constants/icons";
import { User } from "@/constants/enums";

export const Actions = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: {
      isLoading,
      selectedAvailableService,
      availableService,
      centerServicesList,
    },
    actions: { setSelectedAvailableService, setAvailableService },
    handlers: { getServicesByAdmin, getServicesByCenter, getServiceById },
  } = useAvailableServicesCtx();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const confirm = useConfirm();

  const handleReset = async () => {
    if (!workPlace || !workPlace.userType) return;

    const { userType } = workPlace;

    switch (userType) {
      case User.Admin:
        return await getServicesByAdmin(true);
      case User.Center:
        return await getServicesByCenter(true);
    }
  };

  const onDelete = async () => {
    if (
      !workPlace ||
      !workPlace.centerId ||
      !userInfo ||
      !userInfo.userRoles.includes(User.Center)
    )
      return console.error(
        "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)",
      );

    if (!selectedAvailableService || !centerServicesList) return;

    const { centerId } = workPlace;

    const newList = centerServicesList.list
      .filter((item) => item.id !== selectedAvailableService.id)
      .map((s) => ({ servicesAvailableId: s.id }));

    const res = await editCenterServices({
      centerId,
      services: newList,
    });
    if (!res) return;

    const { message } = res;
    toast.success(message);
    getServicesByCenter();
    return setSelectedAvailableService(null);
  };

  const handleRemove = async () => {
    if (!selectedAvailableService) return;

    await confirm({
      description: "آیا از حذف این خدمت مطمئنید؟",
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

  // if (userInfo && userInfo.userRoles.includes(User.Center))
  //   actionButtons.splice(1, 0, {
  //     label: "حذف",
  //     icon: (
  //       <ICONS.Remove
  //         className={cn(
  //           "size-5",
  //           selectedAvailableService && !isLoading && "text-rose-600 "
  //         )}
  //       />
  //     ),
  //     onClick: handleRemove,
  //     disabled: !selectedAvailableService || isLoading,
  //   });
  // if (userInfo && userInfo.userRoles.includes(User.Admin))
  //   actionButtons.splice(1, 0, {
  //     label: "ویرایش",
  //     icon: (
  //       <ICONS.Edit
  //         className={cn(
  //           "size-5",
  //           selectedAvailableService && !isLoading && "text-sky-600"
  //         )}
  //       />
  //     ),
  //     onClick: () => {
  //       setActions((prev) => ({ ...prev, edit: true }));
  //       getServiceById();
  //     },
  //     disabled: !selectedAvailableService || isLoading,
  //   });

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
        <AddService
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
            setSelectedAvailableService(null);
          }}
        />
      )}

      {actions.edit && availableService && (
        <EditService
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setSelectedAvailableService(null);
            setAvailableService(null);
          }}
        />
      )}
    </div>
  );
};
