import { cn } from "@/lib/cn";

interface BadgeUIProps {
  label: string;
  varriant?:
    | "primary"
    | "secondary"
    | "success"
    | "error"
    | "warning"
    | "inherit";
  className?: string;
}

export const BadgeUI = ({ label, varriant, className }: BadgeUIProps) => {
  return (
    <div
      className={cn(
        "w-fit bg-gray-200 text-gray-800 px-2 py-1.5 rounded-sm",
        varriant === "primary" && "bg-[#eef7ff] text-primary",
        varriant === "secondary" && "bg-[#ecedfe] text-[#5b61fa]",
        varriant === "success" && "bg-[#eefce9] text-[#65d13f]",
        varriant === "error" && "bg-[#fce6dd] text-[#ed7356]",
        varriant === "warning" && "bg-[#faeebf] text-[#fac800]",
        varriant === "inherit" && "bg-[#f2f2f2] text-gray-600",
        className
      )}
    >
      {label}
    </div>
  );
};
