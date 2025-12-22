"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { deleteSlider } from "../../../../services";
import { cn } from "@/lib/cn";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { useCenterSlidersCtx } from "../../../context/sliders";
import { AddSlider } from "./addSlider";
import { EditSlider } from "./editSlider";

import { ICONS } from "@/constants/icons";

export const Actions = () => {
  const {
    states: { isLoading, selectedCenterSlider },
    actions: { setSelectedCenterSlider },
    handlers: { getSliders },
  } = useCenterSlidersCtx();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const confirm = useConfirm();

  const { isPending, onSubmit: onDelete } = useAbortableCall(
    async (id: number, { signal }) => {
      const res = await deleteSlider(id, { signal });
      if (!res) return;

      const { message } = res;
      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);
      getSliders();
      setSelectedCenterSlider(null);
    },
    (error) => console.log("ERROR_IN_DELETING_SLIDER", error)
  );

  const handleRemove = async () => {
    if (!selectedCenterSlider) return;

    await confirm({
      description: "آیا از حذف این بنر مطمئنید؟",
    }).then(() => onDelete(selectedCenterSlider.id));
  };

  const actionButtons = [
    {
      label: "افزودن",
      icon: (
        <ICONS.Add
          className={cn("size-5", !isLoading && !isPending && "text-green-600")}
        />
      ),
      onClick: () => setActions((prev) => ({ ...prev, add: true })),
      disabled: isLoading || isPending,
    },
    {
      label: "ویرایش",
      icon: (
        <ICONS.Edit
          className={cn(
            "size-5",
            selectedCenterSlider && !isLoading && !isPending && "text-sky-600"
          )}
        />
      ),
      onClick: () => setActions((prev) => ({ ...prev, edit: true })),
      disabled: !selectedCenterSlider || isLoading || isPending,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn(
            "size-5",
            selectedCenterSlider && !isLoading && !isPending && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedCenterSlider || isLoading || isPending,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn(
            "size-5",
            isLoading || isPending ? "animate-spin" : "text-sky-600 "
          )}
        />
      ),
      onClick: getSliders,
      disabled: isLoading || isPending,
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
        <AddSlider
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
            setSelectedCenterSlider(null);
          }}
        />
      )}

      {actions.edit && selectedCenterSlider && (
        <EditSlider
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setSelectedCenterSlider(null);
          }}
        />
      )}
    </div>
  );
};
