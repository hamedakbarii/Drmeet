"use client";

import { Table } from "./table";
import { Filter } from "./filter";
import { ICONS } from "@/constants/icons";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { cn } from "@/lib/cn";
import { ButtonUI } from "@/common/ui/buttonUI";
import { useState } from "react";
import AddCenterModal from "./addCenterModal";

export const CentersSection = () => {
  const [isShowAddCenterModal, setIsShowCenterModal] = useState(false);

  const actionButtons = [
    {
      label: "افزودن",
      icon: <ICONS.Add className={cn("size-5 text-green-600")} />,
      onClick: () => {
        setIsShowCenterModal(true);
      },
    },
  ];

  return (
    <>
      <section className="h-full py-2 space-y-1 min-h-0 flex-1">
        <div className="flex gap-2">
          {actionButtons.map((a) => (
            <ButtonUI
              key={a.label}
              // disabled={a.disabled}
              onClick={a.onClick}
              className="!min-w-fit !p-1.5 !bg-transparent disabled:!bg-gray-300/50 opacity-60 hover:opacity-100 !border !border-gray-300 !shadow-sm"
            >
              <TooltipUI title={a.label} placement="bottom">
                {a.icon}
              </TooltipUI>
            </ButtonUI>
          ))}
          <Filter />
        </div>

        <Table />
      </section>

      {isShowAddCenterModal && (
        <AddCenterModal onClose={() => setIsShowCenterModal(false)} />
      )}
    </>
  );
};
