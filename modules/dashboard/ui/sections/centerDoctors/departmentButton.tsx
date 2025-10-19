"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Fragment, useState } from "react";
import { Popover } from "@mui/material";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";

import { ICONS } from "@/constants/icons";
import { IGetCenterDoctorsResponse } from "@/common/services/models/IGetCenterDoctorsResponse";

interface DepartmentButtonProps {
  disabled?: boolean;
  doctorId: number;
  departments: IGetCenterDoctorsResponse["list"][number]["departments"];
  handleAdd: () => void;
  handleRemove: (departmentId: number) => Promise<void>;
}

export const DepartmentButton = ({
  disabled,
  doctorId,
  departments,
  handleAdd,
  handleRemove,
}: DepartmentButtonProps) => {
  const pathname = usePathname();

  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div>
      <ButtonUI
        type="button"
        disabled={disabled}
        color="inherit"
        className="!bg-transparent !border-none !min-w-fit !shadow-none"
        onClick={handleClick}
      >
        <ICONS.Departments className="text-secondary hover:text-secondary/50 transition-colors duration-300" />
      </ButtonUI>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full min-w-[220px] max-w-[350px] space-y-2 p-2 h-fit max-h-[250px] overflow-y-auto"
        >
          <div className="flex justify-center sticky top-0 py-0.5 bg-white z-10">
            <TooltipUI title="افزودن بخش">
              <button
                type="button"
                disabled={disabled}
                onClick={() => handleAdd()}
                className="cursor-pointer disabled:text-gray-300 disabled:hover:text-gray-300 disabled:cursor-not-allowed text-green-600 hover:text-green-500 transition-colors duration-300"
              >
                <ICONS.Add className="size-6" />
              </button>
            </TooltipUI>
          </div>
          <hr className="text-gray-300" />
          {departments.map((d, index) => (
            <Fragment key={d.id}>
              <div className="flex items-center justify-between gap-2">
                <p className="text-gray-500">{d.name}</p>
                <div className="flex items-center gap-2">
                  <Link
                    href={`${pathname}/shift/${doctorId}/${d.id}`}
                    className="block w-fit mx-auto"
                  >
                    <TooltipUI title="مدیریت شیفت">
                      <ICONS.CalendarClock className="text-secondary hover:text-secondary/50 transition-colors duration-300" />
                    </TooltipUI>
                  </Link>
                  <TooltipUI title="حذف پزشک از بخش">
                    <ButtonUI
                      loading={disabled}
                      size="small"
                      color="error"
                      onClick={async (e) => {
                        e.stopPropagation();
                        await handleRemove(d.id);
                      }}
                      className="!min-w-[45px]"
                    >
                      <ICONS.Remove className="size-4.5" />
                    </ButtonUI>
                  </TooltipUI>
                </div>
              </div>
              {index !== departments.length - 1 && (
                <hr className="text-gray-300" />
              )}
            </Fragment>
          ))}
        </div>
      </Popover>
    </div>
  );
};
