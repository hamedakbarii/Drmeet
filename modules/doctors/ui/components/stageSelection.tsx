import { TooltipUI } from "@/common/ui/tooltipUI";

import { cn } from "@/lib/cn";

import { ICONS } from "@/constants/icons";
import { ReceiveTurnStage } from "@/constants/enums/receiveTurnSteps";

interface StageSelectionProps {
  stage: ReceiveTurnStage;
}

export const StageSelection = ({ stage }: StageSelectionProps) => {
  return (
    <div className="w-full relative flex items-center justify-evenly">
      <div
        className={cn(
          "h-3 bg-primary absolute right-0 rounded-full transition-all duration-500 ease-in-out z-0",
          stage === ReceiveTurnStage.Center_Stage && "w-1/4",
          stage === ReceiveTurnStage.DateTime_Stage && "w-1/2",
          stage === ReceiveTurnStage.Confirmation_Stage && "w-9/12"
        )}
      />
      <TooltipUI title="انتخاب مرکز" position="bottom">
        <div
          className={cn(
            "size-11 border shadow-sm rounded-full flex items-center justify-center z-10",
            stage >= ReceiveTurnStage.Center_Stage
              ? "bg-primary border-primary"
              : "bg-gray-100 border-gray-50"
          )}
        >
          <ICONS.Hospital
            className={cn(
              "size-5",
              stage >= ReceiveTurnStage.Center_Stage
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
            stage >= ReceiveTurnStage.DateTime_Stage
              ? "bg-primary border-primary"
              : "bg-gray-100 border-gray-50"
          )}
        >
          <ICONS.CalendarClock
            className={cn(
              "size-5",
              stage >= ReceiveTurnStage.DateTime_Stage
                ? "text-gray-50"
                : "text-primary"
            )}
          />
        </div>
      </TooltipUI>
      <TooltipUI title="ثبت نوبت" position="bottom">
        <div
          className={cn(
            "size-11 border shadow-sm rounded-full flex items-center justify-center z-10",
            stage >= ReceiveTurnStage.Confirmation_Stage
              ? "bg-primary border-primary"
              : "bg-gray-100 border-gray-50"
          )}
        >
          <ICONS.ConfirmCheck
            className={cn(
              "size-6",
              stage >= ReceiveTurnStage.Confirmation_Stage
                ? "text-gray-50"
                : "text-primary"
            )}
          />
        </div>
      </TooltipUI>
    </div>
  );
};
