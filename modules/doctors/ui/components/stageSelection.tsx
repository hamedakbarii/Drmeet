import { TooltipUI } from "@/common/ui/tooltipUI";

import { cn } from "@/lib/cn";

import { ICONS } from "@/constants/icons";
import { Stage_Type } from "@/constants/stage";

interface StageSelectionProps {
  stage: Stage_Type;
}

export const StageSelection = ({ stage }: StageSelectionProps) => {
  return (
    <div className="relative flex items-center justify-evenly">
      <div
        className={cn(
          "h-2 bg-primary absolute right-0 rounded-full transition-all duration-500 ease-in-out z-0",
          stage === Stage_Type.Center_Stage && "w-1/5",
          stage === Stage_Type.Date_Time_Stage && "w-6/12",
          stage === Stage_Type.Confirmation_Stage && "w-9/12"
        )}
      />
      <TooltipUI title="انتخاب مرکز" position="bottom">
        <div
          className={cn(
            "size-11 border shadow-sm rounded-full flex items-center justify-center z-10",
            stage >= Stage_Type.Center_Stage
              ? "bg-primary border-primary"
              : "bg-gray-100 border-gray-50"
          )}
        >
          <ICONS.Hospital
            className={cn(
              "size-5",
              stage >= Stage_Type.Center_Stage ? "text-gray-50" : "text-primary"
            )}
          />
        </div>
      </TooltipUI>
      <TooltipUI title="انتخاب تاریخ و زمان" position="bottom">
        <div
          className={cn(
            "size-11 border shadow-sm rounded-full flex items-center justify-center z-10",
            stage >= Stage_Type.Date_Time_Stage
              ? "bg-primary border-primary"
              : "bg-gray-100 border-gray-50"
          )}
        >
          <ICONS.CalendarClock
            className={cn(
              "size-5",
              stage >= Stage_Type.Date_Time_Stage
                ? "text-gray-50"
                : "text-primary"
            )}
          />
        </div>
      </TooltipUI>
      <TooltipUI title="انتخاب تاریخ و زمان" position="bottom">
        <div
          className={cn(
            "size-11 border shadow-sm rounded-full flex items-center justify-center z-10",
            stage >= Stage_Type.Confirmation_Stage
              ? "bg-primary border-primary"
              : "bg-gray-100 border-gray-50"
          )}
        >
          <ICONS.ConfirmCheck
            className={cn(
              "size-6",
              stage >= Stage_Type.Confirmation_Stage
                ? "text-gray-50"
                : "text-primary"
            )}
          />
        </div>
      </TooltipUI>
    </div>
  );
};
