import { TooltipUI } from "@/common/ui/tooltipUI";

import { cn } from "@/lib/cn";

import { ICONS } from "@/constants/icons";
import { ReceiveTurnStage } from "@/constants/enums/receiveTurnSteps";

interface StageSelectionProps {
  stage: ReceiveTurnStage;
  finished?: boolean;
}

export const StageSelection = ({ stage, finished }: StageSelectionProps) => {
  return (
    <div className="w-full relative flex items-center justify-evenly">
      <div className="absolute w-full h-3 border border-gray-300 rounded-full overflow-hidden">
        <div
          className={cn(
            "bg-secondary transition-all duration-500 ease-in-out h-full rounded-full",
            stage === ReceiveTurnStage.Center_Stage && "w-1/4",
            stage === ReceiveTurnStage.DateTime_Stage && "w-1/2",
            stage === ReceiveTurnStage.Confirmation_Stage && "w-9/12",
            finished && "w-full"
          )}
        />
      </div>
      <TooltipUI title="انتخاب مرکز" placement="bottom">
        <div
          className={cn(
            "size-11 border shadow-sm rounded-full flex items-center justify-center z-10",
            stage >= ReceiveTurnStage.Center_Stage
              ? "bg-secondary border-secondary"
              : "bg-gray-100 border-gray-50"
          )}
        >
          <ICONS.Hospital
            className={cn(
              "size-5",
              stage >= ReceiveTurnStage.Center_Stage
                ? "text-gray-50"
                : "text-secondary"
            )}
          />
        </div>
      </TooltipUI>
      <TooltipUI title="انتخاب تاریخ و زمان" placement="bottom">
        <div
          className={cn(
            "size-11 border shadow-sm rounded-full flex items-center justify-center z-10",
            stage >= ReceiveTurnStage.DateTime_Stage
              ? "bg-secondary border-secondary"
              : "bg-gray-100 border-gray-50"
          )}
        >
          <ICONS.CalendarClock
            className={cn(
              "size-5",
              stage >= ReceiveTurnStage.DateTime_Stage
                ? "text-gray-50"
                : "text-secondary"
            )}
          />
        </div>
      </TooltipUI>
      <TooltipUI title="ثبت نوبت" placement="bottom">
        <div
          className={cn(
            "size-11 border shadow-sm rounded-full flex items-center justify-center z-10",
            stage >= ReceiveTurnStage.Confirmation_Stage
              ? "bg-secondary border-secondary"
              : "bg-gray-100 border-gray-50"
          )}
        >
          <ICONS.ConfirmCheck
            className={cn(
              "size-6",
              stage >= ReceiveTurnStage.Confirmation_Stage
                ? "text-gray-50"
                : "text-secondary"
            )}
          />
        </div>
      </TooltipUI>
    </div>
  );
};
