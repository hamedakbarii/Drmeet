"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { deleteLicense } from "../../../services";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { useLicenseCtx } from "../../context/license";
import { AddLicense } from "./addLicense";
import { EditLicense } from "./editLicense";

import { ICONS } from "@/constants/icons";

export const Actions = () => {
  const {
    states: { isLoading, selectedLicense, license },
    actions: { setSelectedLicense, setLicense },
    handlers: { getLicensesList, getLicenseItemById },
  } = useLicenseCtx();
  const confirm = useConfirm();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });

  const handleRemove = async () => {
    if (!selectedLicense) return;

    await confirm({
      description: "آیا از حذف این لایسنس مطمئنید؟",
    }).then(async () => {
      const res = await deleteLicense(selectedLicense.id);
      if (!res) return;

      const { message } = res;
      toast.success(message);
      getLicensesList();
      setSelectedLicense(null);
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
            selectedLicense && !isLoading && "text-sky-600"
          )}
        />
      ),
      onClick: () => {
        if (!selectedLicense) return;

        setActions((prev) => ({ ...prev, edit: true }));
        getLicenseItemById(selectedLicense.id);
      },
      disabled: !selectedLicense || isLoading,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn(
            "size-5",
            selectedLicense && !isLoading && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedLicense || isLoading,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: getLicensesList,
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
        <AddLicense
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
            setSelectedLicense(null);
          }}
        />
      )}
      {actions.edit && license && (
        <EditLicense
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setLicense(null);
            setSelectedLicense(null);
          }}
        />
      )}
    </div>
  );
};
