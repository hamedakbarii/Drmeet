"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { deleteDoctorTariff } from "../../../services";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { useCenterDoctorTariffsCtx } from "../../context/centerDoctorTariffs";
import { AddTariff } from "./addTariff";
import { EditTariff } from "./editTariff";

import { ICONS } from "@/constants/icons";

export const Actions = () => {
  const {
    states: { isLoading, selectedTariff, tariff },
    actions: { setSelectedTariff, setTariff },
    handlers: { getTariffs, getTariffById },
  } = useCenterDoctorTariffsCtx();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const confirm = useConfirm();

  const handleRemove = async () => {
    if (!selectedTariff) return;

    await confirm({
      description: "آیا از حذف این تعرفه مطمئنید؟",
    }).then(async () => {
      const res = await deleteDoctorTariff(selectedTariff.id);
      if (!res) return;

      const { message } = res;
      toast.success(message);
      getTariffs();
      setSelectedTariff(null);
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
            selectedTariff && !isLoading && "text-sky-600"
          )}
        />
      ),
      onClick: () => {
        setActions((prev) => ({ ...prev, edit: true }));
        getTariffById();
      },
      disabled: !selectedTariff || isLoading,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn(
            "size-5",
            selectedTariff && !isLoading && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedTariff || isLoading,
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
          <TooltipUI title={a.label} placement="bottom">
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
            setSelectedTariff(null);
          }}
        />
      )}

      {actions.edit && tariff && (
        <EditTariff
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setSelectedTariff(null);
            setTariff(null);
          }}
        />
      )}
    </div>
  );
};
