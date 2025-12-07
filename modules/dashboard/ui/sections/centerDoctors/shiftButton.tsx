import { Fragment, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { toPersianTimes } from "@/lib/dateTimeHelper";

import { TooltipUI } from "@/common/ui/tooltipUI";
import { Popover } from "@mui/material";
import { ButtonUI } from "@/common/ui/buttonUI";

import { ICONS } from "@/constants/icons";
import { IGetCenterDoctorsResponse } from "@/common/services/models/IGetCenterDoctorsResponse";
import { ShiftTypeLabel } from "@/constants/enums/shiftType";
import { WeekDaysLabel } from "@/constants/enums/weekDays";

type IShift = IGetCenterDoctorsResponse["list"][number]["shifts"][number];

interface ShiftButtonProps {
  disabled?: boolean;
  doctorId: number;
  shifts: IShift[];
  handleRemove: (shiftId: number) => Promise<void>;
}

const formatShift = (shift: IShift) => {
  return `${WeekDaysLabel[shift.dayOfWeek]} (${
    ShiftTypeLabel[shift.shiftType]
  }) از ${toPersianTimes(shift.startTime)} تا ${toPersianTimes(shift.endTime)}`;
};

export const ShiftButton = ({
  doctorId,
  shifts,
  disabled,
  handleRemove,
}: ShiftButtonProps) => {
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
        <ICONS.CalendarClock className="text-secondary hover:text-secondary/50 transition-colors duration-300" />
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
          className="w-full min-w-[270px] max-w-[450px] space-y-2 p-3 h-fit max-h-[250px] overflow-y-auto"
        >
          {shifts.map((s, index) => (
            <Fragment key={s.shiftId}>
              <div className="flex items-center justify-between gap-2">
                <p className="text-gray-500">{formatShift(s)}</p>
                <TooltipUI title="حذف شیفت پزشک">
                  <ButtonUI
                    loading={disabled}
                    size="small"
                    color="error"
                    onClick={async (e) => {
                      e.stopPropagation();
                      await handleRemove(s.shiftId);
                    }}
                    className="!min-w-[45px]"
                  >
                    <ICONS.Remove className="size-4.5" />
                  </ButtonUI>
                </TooltipUI>
              </div>
              {index !== shifts.length - 1 && <hr className="text-gray-300" />}
            </Fragment>
          ))}

          {shifts.length > 0 && <hr className="text-gray-300" />}
          <div className="flex justify-center sticky -bottom-3 py-1 bg-white z-10">
            {disabled ? (
              <button
                type="button"
                disabled={disabled}
                className="cursor-pointer disabled:text-gray-300 disabled:hover:text-gray-300 disabled:cursor-not-allowed text-black hover:text-black/50 transition-colors duration-300"
              >
                <ICONS.Settings className="size-6" />
              </button>
            ) : (
              <Link
                href={`${pathname}/shift/${doctorId}`}
                className="block w-fit mx-auto"
              >
                <TooltipUI title="مدیریت شیفت">
                  <ICONS.Settings className="text-black hover:text-black/50 transition-colors duration-300" />
                </TooltipUI>
              </Link>
            )}
          </div>
        </div>
      </Popover>
    </div>
  );
};
