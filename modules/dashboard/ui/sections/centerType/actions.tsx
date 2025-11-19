"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { deleteCenterType } from "../../../services";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { useCenterTypesCtx } from "../../context/centerType";
import { AddCenterType } from "./addCenterType";
import { EditCenterType } from "./editCenterType";

import { ICONS } from "@/constants/icons";

export const Actions = () => {
  const {
    states: { isLoading, selectedCenterActivityType, centerActivityType },
    actions: { setSelectedCenterActivityType, setCenterActivityType },
    handlers: { getCenterAcitivyTypeList, getCenterActivityType },
  } = useCenterTypesCtx();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const confirm = useConfirm();

  const handleRemove = async () => {
    if (!selectedCenterActivityType) return;

    await confirm({
      description: "آیا از حذف این نوع مطمئنید؟",
    }).then(async () => {
      const res = await deleteCenterType(selectedCenterActivityType.id);
      if (!res) return;

      const { message } = res;
      toast.success(message);
      getCenterAcitivyTypeList();
      setSelectedCenterActivityType(null);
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
            selectedCenterActivityType && !isLoading && "text-sky-600"
          )}
        />
      ),
      onClick: () => {
        setActions((prev) => ({ ...prev, edit: true }));
        getCenterActivityType();
      },
      disabled: !selectedCenterActivityType || isLoading,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn(
            "size-5",
            selectedCenterActivityType && !isLoading && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedCenterActivityType || isLoading,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: () => getCenterAcitivyTypeList(true),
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
        <AddCenterType
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
            setSelectedCenterActivityType(null);
          }}
        />
      )}

      {actions.edit && centerActivityType && (
        <EditCenterType
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setSelectedCenterActivityType(null);
            setCenterActivityType(null);
          }}
        />
      )}
    </div>
  );
};
