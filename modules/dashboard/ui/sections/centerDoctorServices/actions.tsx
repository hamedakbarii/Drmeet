"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

import { updateDoctorAvailableServices } from "../../../services";
import { cn } from "@/lib/cn";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { useCenterDoctorServicesCtx } from "../../context/centerDoctorServices";

import { ICONS } from "@/constants/icons";
import { AddCenterDoctorService } from "./addCenterDoctorService";
import { User } from "@/constants/enums/user";

export const Actions = () => {
  const params = useParams<{ doctorId: string }>();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { isLoading, selectedService, centerDoctorServicesList },
    actions: { setSelectedService },
    handlers: { getServices },
  } = useCenterDoctorServicesCtx();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const confirm = useConfirm();

  const handleReset = async () => {
    if (!userInfo) return;

    await getServices(true);
  };

  const { isPending: isDeleting, onSubmit: onDelete } = useAbortableCall(
    async ({ serviceId }: { serviceId: number }, { signal }) => {
      if (
        !workPlace ||
        !workPlace.centerId ||
        !userInfo ||
        !userInfo.userRoles.includes(User.Center)
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      if (!centerDoctorServicesList) return;

      const { centerId } = workPlace;
      const newList = centerDoctorServicesList.list
        .filter((s) => s.id !== serviceId)
        .map((s) => s.id);

      const res = await updateDoctorAvailableServices(
        {
          centerId,
          doctorId: +params.doctorId,
          servicesAvailableId: newList,
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;

      return message;
    },
    async (message) => {
      if (typeof message === "string") toast.success(message);

      await getServices(true);
    },
    (error) => console.log("ERROR_IN_DELETING_DOCTOR_SERVICE", error)
  );

  const handleRemove = async () => {
    if (!selectedService) return;

    await confirm({
      description: "آیا از حذف این خدمت مطمئنید؟",
    }).then(async () => {
      onDelete({
        serviceId: selectedService.id,
      });
    });
  };

  const actionButtons = [
    {
      label: "افزودن",
      icon: (
        <ICONS.Add className={cn("size-5", !isLoading && "text-green-600")} />
      ),
      onClick: () => setActions((prev) => ({ ...prev, add: true })),
      disabled: isLoading || isDeleting,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn(
            "size-5",
            selectedService && !isLoading && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedService || isLoading || isDeleting,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: handleReset,
      disabled: isLoading || isDeleting,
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
        <AddCenterDoctorService
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
            setSelectedService(null);
          }}
        />
      )}
    </div>
  );
};
