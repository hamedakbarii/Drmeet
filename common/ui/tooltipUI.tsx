import { cn } from "@/lib/cn";

const Position = {
  Top: "top",
  Bottom: "bottom",
  Left: "left",
  Right: "right",
} as const;

type IPosition = (typeof Position)[keyof typeof Position];

interface ToolTipProps {
  title: string;
  position?: IPosition;
  children: React.ReactNode;
}

export const TooltipUI = ({
  title,
  position = "top",
  children,
}: ToolTipProps) => {
  return (
    <div
      data-tip={`${title}`}
      className={cn(
        `
            w-fit
            relative
            before:duration-300
            before:content-[attr(data-tip)] 
            before:absolute 
            before:px-3 
            before:py-2 
            before:w-max 
            before:max-w-xs 
            before:border
            before:border-gray-200
            before:bg-white
            before:shadow-sm
            dark:before:bg-slate-700
            before:text-black 
            dark:before:text-gray-50
            before:rounded-md 
            before:opacity-0 
            before:transition-all
            after:absolute 
            after:h-0 
            after:w-0 
            after:border-6
            after:border-t-gray-white
            dark:after:border-t-gray-700 
            after:text-white
            dark:after:text-gray-50
            after:border-l-transparent 
            after:border-b-transparent 
            after:border-r-transparent 
            after:opacity-0 
            after:transition-all
            after:duration-300
            before:invisible
            hover:before:visible
            hover:before:opacity-100 
            hover:after:opacity-100
            text-sm
            z-10
            cursor-pointer
            transition-all
          `,
        position === "top" &&
          `
              before:-translate-x-1/2 
              before:-translate-y-full 
              before:left-1/2 
              before:-top-1
              after:left-1/2 
              after:-top-1
              after:-translate-x-1/2 
            `,
        position === "bottom" &&
          `
            before:-translate-x-1/2 
            before:-translate-y-full 
            before:left-1/2 
            before:-bottom-[75px]
            after:left-1/2 
            after:-bottom-0
            after:rotate-180
            after:-translate-x-1/2 
          `,
        position === "left" &&
          `
            before:-translate-x-1/2 
            before:-translate-y-full 
            before:right-0
            before:-bottom-8
            after:right-10
            after:top-1/2
            after:-translate-y-1/2
            after:-rotate-90
            after:translate-x-1/2 
          `,
        position === "right" &&
          `
            before:-translate-x-1/2 
            before:-translate-y-full 
            before:left-[90.5px]
            before:-bottom-8
            after:right-2
            after:top-1/2
            after:-translate-y-1/2
            after:rotate-90
            after:translate-x-1/2 
          `
      )}
    >
      {children}
    </div>
  );
};
