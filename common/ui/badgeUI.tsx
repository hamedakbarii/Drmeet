import { cn } from "@/lib/cn";

interface BadgeUIProps {
  label: string;
  varriant?: "success" | "error" | "warning";
  className?: string;
}

export const BadgeUI = ({ label, varriant, className }: BadgeUIProps) => {
  return (
    <div
      className={cn(
        "w-fit bg-gray-200 text-gray-800 px-2 py-1.5 rounded-sm",
        varriant === "success" && "bg-[#eefce9] text-[#65d13f]",
        varriant === "error" && "bg-[#fce6dd] text-[#ed7356]",
        varriant === "warning" && "bg-[#faeebf] text-[#fac800]"
      )}
    >
      {label}
    </div>
  );
};
