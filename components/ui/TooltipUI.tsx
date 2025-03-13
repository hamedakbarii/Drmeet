interface ToolTipProps {
  title: string;
  children: React.ReactNode;
}

export const TooltipUI = ({ title, children }: ToolTipProps) => {
  return (
    <div
      data-tip={`${title}`}
      className={`
          relative
          before:duration-300
          before:content-[attr(data-tip)] 
          before:absolute 
          before:px-3 
          before:py-2 
          before:left-1/2 
          before:-top-1
          before:w-max 
          before:max-w-xs 
          before:border
          before:border-gray-200
          before:-translate-x-1/2 
          before:-translate-y-full 
          before:bg-white
          before:shadow-sm
          dark:before:bg-slate-700
          before:text-black 
          dark:before:text-gray-50
          before:rounded-md 
          before:opacity-0 
          before:transition-all
          after:absolute 
          after:left-1/2 
          after:-top-1
          after:h-0 
          after:w-0 
          after:-translate-x-1/2 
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
          hover:before:opacity-100 
          hover:after:opacity-100
          text-sm
          cursor-pointer
          transition-all
        `}
    >
      {children}
    </div>
  );
};
