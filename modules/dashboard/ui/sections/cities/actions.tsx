"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { deleteIranCity } from "../../../services";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { useCitiesCtx } from "../../context/cities";
import { AddCity } from "./addCity";
import { EditCity } from "./editCity";

import { ICONS } from "@/constants/icons";

export const Actions = () => {
  const {
    states: { isLoading, selectedCity, city },
    actions: { setSelectedCity, setCity },
    handlers: { getCities, getCityById },
  } = useCitiesCtx();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const confirm = useConfirm();

  const handleRemove = async () => {
    if (!selectedCity) return;

    await confirm({
      description: "آیا از حذف این شهر مطمئنید؟",
    }).then(async () => {
      const res = await deleteIranCity(selectedCity.id);
      if (!res) return;

      const { message } = res;
      toast.success(message);
      getCities();
      setSelectedCity(null);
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
          className={cn("size-5", selectedCity && !isLoading && "text-sky-600")}
        />
      ),
      onClick: () => {
        setActions((prev) => ({ ...prev, edit: true }));
        getCityById();
      },
      disabled: !selectedCity || isLoading,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn(
            "size-5",
            selectedCity && !isLoading && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedCity || isLoading,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: () => getCities(true),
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
        <AddCity
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
            setSelectedCity(null);
          }}
        />
      )}

      {actions.edit && city && (
        <EditCity
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setSelectedCity(null);
            setCity(null);
          }}
        />
      )}
    </div>
  );
};
