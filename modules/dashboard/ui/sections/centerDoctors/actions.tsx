"use client";

import toast from "react-hot-toast";

import { cn } from "@/lib/cn";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";

import { useCenterDoctorsCtx } from "../../context/centerDoctors";
import { AddDoctorToCenter } from "./addDoctorToCenter";
import { AddDoctorToDepartment } from "./addDoctorToDepartment";

import { ICONS } from "@/constants/icons";

export const Actions = () => {
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { isLoading, selectedDoctor, actions },
    actions: { setSelectedDoctor, setActions },
    handlers: { getCenterDoctorsList },
  } = useCenterDoctorsCtx();

  const actionButtons = [
    {
      label: "افزودن",
      icon: (
        <ICONS.Add className={cn("size-5", !isLoading && "text-green-600")} />
      ),
      onClick: () => {
        if (!workPlace || !workPlace.departmentId) {
          return toast.custom(
            "بخش نامشخص! ابتدا از قسمت «تغییر نقش/محل کار» بخش مورد نظر را انتخاب کنید"
          );
        }
        setActions((prev) => ({ ...prev, add: true }));
      },
      disabled: isLoading,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: () => getCenterDoctorsList(true),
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
        <AddDoctorToCenter
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
            setSelectedDoctor(null);
          }}
        />
      )}

      {actions.edit && selectedDoctor && (
        <AddDoctorToDepartment
          doctorId={selectedDoctor.id}
          doctorName={selectedDoctor.fullName}
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setSelectedDoctor(null);
          }}
        />
      )}
    </div>
  );
};
