"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { deleteExpertise } from "../../../services";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { useExpertisesCtx } from "../../context/expertises";
import { AddExpertise } from "./addExpertise";
import { EditExpertise } from "./editExpertise";

import { ICONS } from "@/constants/icons";

export const Actions = () => {
  const {
    states: { isLoading, selectedExpertise, expertise },
    actions: { setSelectedExpertise, setExpertise },
    handlers: { getExpertiseList, getExpertise },
  } = useExpertisesCtx();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const confirm = useConfirm();

  const handleRemove = async () => {
    if (!selectedExpertise) return;

    await confirm({
      description: "آیا از حذف این تخصص مطمئنید؟",
    }).then(async () => {
      const res = await deleteExpertise(selectedExpertise.id);
      if (!res) return;

      const { message } = res;
      toast.success(message);
      getExpertiseList();
      setSelectedExpertise(null);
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
            selectedExpertise && !isLoading && "text-sky-600"
          )}
        />
      ),
      onClick: () => {
        setActions((prev) => ({ ...prev, edit: true }));
        getExpertise();
      },
      disabled: !selectedExpertise || isLoading,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn(
            "size-5",
            selectedExpertise && !isLoading && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedExpertise || isLoading,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: () => getExpertiseList(true),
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
        <AddExpertise
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
            setSelectedExpertise(null);
          }}
        />
      )}

      {actions.edit && expertise && (
        <EditExpertise
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setSelectedExpertise(null);
            setExpertise(null);
          }}
        />
      )}
    </div>
  );
};
