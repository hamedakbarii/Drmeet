"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { deleteConsultationRequest } from "../../../services";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { useConsultationCtx } from "../../context/consultation";

import { ICONS } from "@/constants/icons";

export const Actions = () => {
  const {
    states: {
      isConsultationListLoading: isLoading,
      selectedConsultation,
      consultation,
    },
    actions: { setSelectedConsultation, setConsultation },
    handlers: { getConsultaionList, getConsultaion },
  } = useConsultationCtx();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const confirm = useConfirm();

  const handleRemove = async () => {
    if (!selectedConsultation) return;

    await confirm({
      description: "آیا از حذف این درخواست مطمئنید؟",
    }).then(async () => {
      const res = await deleteConsultationRequest(selectedConsultation.id);
      if (!res) return;

      const { message } = res;
      toast.success(message);
      getConsultaionList({});
      setSelectedConsultation(null);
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
            selectedConsultation && !isLoading && "text-sky-600"
          )}
        />
      ),
      onClick: () => {
        if (!selectedConsultation) return;
        setActions((prev) => ({ ...prev, edit: true }));
        getConsultaion(selectedConsultation.id);
      },
      disabled: !selectedConsultation || isLoading,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn(
            "size-5",
            selectedConsultation && !isLoading && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedConsultation || isLoading,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: () => getConsultaionList({ reset: true }),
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

      {/* {actions.add && (
        <AddTariff
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
            setSelectedConsultation(null);
          }}
        />
      )}

      {actions.edit && consultation && (
        <EditTariff
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setSelectedConsultation(null);
            setConsultation(null);
          }}
        />
      )} */}
    </div>
  );
};
