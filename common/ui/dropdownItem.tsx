import Link from "next/link";
import { LucideIcon } from "lucide-react";

import { cn } from "@/lib/cn";
interface DropdownItemProps {
  label: string;
  icon?: LucideIcon;
  link?: boolean;
  href?: string;
  iconSize?: number;
  className?: string;
  onClick?: () => void;
}

export function DropdownItem({
  label,
  icon: Icon,
  link,
  href,
  iconSize,
  className,
  onClick,
}: DropdownItemProps) {
  if (link && !href)
    console.warn(
      "The DropdownItem component is being used in the wrong order.(When link prop is set the href must be set either)"
    );

  if (href && !link)
    console.warn(
      "The DropdownItem component is being used in the wrong order.(When href prop is set the link must be set either)"
    );
  if (!link && !href && !onClick)
    console.warn(
      "The DropdownItem component is being used in the wrong order.(Currently you're rendering button with using DropdownItem and onClick is neccessary)"
    );

  if (link)
    return (
      <li>
        <Link
          href={href ?? ""}
          className={cn(
            "py-1.5 flex items-center gap-2 text-sm opacity-70 hover:opacity-100 transition-all duration-300 ease-in-out cursor-pointer px-3 hover:bg-gray-100",
            className
          )}
        >
          {Icon && <Icon size={iconSize || 26} />}
          <p className="w-full text-center">{label}</p>
        </Link>
      </li>
    );

  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "w-full py-1.5 flex items-center gap-2 text-sm opacity-70 hover:opacity-100 transition-all duration-300 ease-in-out cursor-pointer px-3 hover:bg-gray-100",
          className
        )}
      >
        {Icon && <Icon size={iconSize || 26} />}
        <p className="w-full text-center">{label}</p>
      </button>
    </li>
  );
}
