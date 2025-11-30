"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { deleteLayoutItems } from "@/modules/dashboard/services";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { useAdminCustomizationCtx } from "../../../context/customization";
import { AddLayoutItem } from "./addLayoutItem";
import { EditLayoutItem } from "./editLayoutItem";

import { ICONS } from "@/constants/icons";

export const Actions = () => {
  const {
    states: { isLoading, selectedLayoutItem },
    actions: { setSelectedLayoutItem },
    handlers: { getLayoutItemsList },
  } = useAdminCustomizationCtx();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const confirm = useConfirm();

  const handleRemove = async () => {
    if (!selectedLayoutItem) return;

    await confirm({
      description: "آیا از حذف این مشاوره مطمئنید؟",
    }).then(async () => {
      const res = await deleteLayoutItems(selectedLayoutItem.id);
      if (!res) return;

      const { message } = res;
      toast.success(message);
      getLayoutItemsList();
      setSelectedLayoutItem(null);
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
            selectedLayoutItem && !isLoading && "text-sky-600"
          )}
        />
      ),
      onClick: () => setActions((prev) => ({ ...prev, edit: true })),
      disabled: !selectedLayoutItem || isLoading,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn(
            "size-5",
            selectedLayoutItem && !isLoading && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedLayoutItem || isLoading,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: () => getLayoutItemsList(),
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
        <AddLayoutItem
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
          }}
        />
      )}

      {actions.edit && selectedLayoutItem && (
        <EditLayoutItem
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setSelectedLayoutItem(null);
          }}
        />
      )}
    </div>
  );
};
