import { LucideIcon } from "lucide-react";
import Link from "next/link";

export function DropdownItem({
  label,
  icon: Icon,
  link,
  href,
  onClick,
}: {
  label: string;
  icon?: LucideIcon;
  link?: boolean;
  href?: string;
  onClick?: () => void;
}) {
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

  return (
    <li className="py-1.5 flex items-center gap-2 opacity-70 hover:opacity-100 transition-all duration-300 ease-in-out cursor-pointer px-3 hover:bg-gray-100">
      {Icon ? <Icon /> : null}
      {link ? (
        <Link href={href ?? ""} className="text-center inline-block w-full">
          {" "}
          {label}
        </Link>
      ) : (
        <button
          type="button"
          onClick={onClick}
          className="text-center w-full cursor-pointer"
        >
          {label}
        </button>
      )}
    </li>
  );
}
