"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";

import { deleteCenterDoctorService } from "../../../services";
import { AccessControl } from "@/lib/accessControl";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useCenterDoctorServicesCtx } from "../../context/centerDoctorServices";
import { AddService } from "./addService";

import { ICONS } from "@/constants/icons";
import { User } from "@/constants/enums";

export const Actions = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const params = useParams<{ doctorId: string }>();

  const {
    states: { isLoading, selectedService },
    actions: { setSelectedService },
    handlers: { getServices },
  } = useCenterDoctorServicesCtx();

  const [actions, setActions] = useState({
    add: false,
  });
  const confirm = useConfirm();

  const handleRemove = async () => {
    if (!selectedService) return;

    await confirm({
      description: "آیا از حذف این خدمت مطمئنید؟",
    }).then(async () => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }
      if (!userInfo) return null;

      const res = await deleteCenterDoctorService({
        centerId: userInfo.user.personalInfo.customId,
        doctorId: +params.doctorId,
        servicesAvailableId: selectedService.id,
      });
      if (!res) return;

      toast.success(res.message);
      getServices({});
      setSelectedService(null);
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
            selectedService && !isLoading && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedService || isLoading,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: () => getServices({ reset: true }),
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
        <AddService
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
