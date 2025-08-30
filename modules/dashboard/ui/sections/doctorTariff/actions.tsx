"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { deleteDoctorTariff } from "../../../services";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { useDoctorTariffsCtx } from "../../context/doctorTariff";
import { AddTariff } from "./addTariff";
// import { EditService } from "./editService";

import { ICONS } from "@/constants/icons";

export const Actions = () => {
  const {
    states: { isLoading, selectedDoctorTariff, doctorTariff },
    actions: { setSelectedDoctorTariff, setDoctorTariff },
    handlers: { getTariffs, getTariffById },
  } = useDoctorTariffsCtx();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const confirm = useConfirm();

  const handleRemove = async () => {
    if (!selectedDoctorTariff) return;

    await confirm({
      description: "آیا از حذف این خدمت مطمئنید؟",
    }).then(async () => {
      const res = await deleteDoctorTariff(selectedDoctorTariff.id);
      if (!res) return;

      const { message } = res;
      toast.success(message);
      getTariffs();
      setSelectedDoctorTariff(null);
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
      label: "ویرایش",
      icon: (
        <ICONS.Edit
          className={cn(
            "size-5",
            selectedDoctorTariff && !isLoading && "text-sky-600"
          )}
        />
      ),
      onClick: () => {
        setActions((prev) => ({ ...prev, edit: true }));
        getTariffById();
      },
      disabled: !selectedDoctorTariff || isLoading,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn(
            "size-5",
            selectedDoctorTariff && !isLoading && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedDoctorTariff || isLoading,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: () => getTariffs(true),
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
          <TooltipUI title={a.label} position="bottom">
            {a.icon}
          </TooltipUI>
        </ButtonUI>
      ))}

      {actions.add && (
        <AddTariff
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
            setSelectedDoctorTariff(null);
          }}
        />
      )}

      {/* {actions.edit && doctorTariff && (
        <EditService
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setSelectedDoctorTariff(null);
            setDoctorTariff(null);
          }}
        />
      )} */}
    </div>
  );
};
