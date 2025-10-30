import { cn } from "@/lib/cn";

interface BarProps {
  value: number;
  variant?: "success" | "danger" | "warning";
}

export const Bar = ({ value, variant }: BarProps) => {
  return (
    <div className="h-3.5 bg-gray-100 w-full rounded-xl overflow-hidden">
      <div
        className={cn(
          "h-full bg-gray-400 rounded-xl",
          variant === "success" && "bg-green-600",
          variant === "danger" && "bg-rose-600",
          variant === "warning" && "bg-amber-600"
        )}
        style={{
          width: `${value}%`,
        }}
      />
    </div>
  );
};
