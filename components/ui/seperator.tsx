import { cn } from "@/lib/cn";

interface SeparatorProps {
  className?: string;
}

export const Seperator = ({ className }: SeparatorProps) => {
  return <hr className={cn("text-gray-300", className)} />;
};
