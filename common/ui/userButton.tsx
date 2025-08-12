"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Avatar } from "@mui/material";
import { LucideIcon } from "lucide-react";

import { cn } from "@/lib/cn";

import { useAppLocalStorageStore } from "../providers/localStorageStoreProvider";
import { useAppCookieStore } from "../providers/cookieStoreProvider";

import { ICONS } from "@/constants/icons";

export const UserButton = () => {
  const { user, dispatchUser } = useAppLocalStorageStore((s) => s);
  const { dispatchToken } = useAppCookieStore((s) => s);

  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const handleLogout = async () => {
    dispatchToken(null);
    dispatchUser(null);
  };

  useEffect(() => {
    if (!menuRef) return;

    const handler = (e: any) => {
      if (!menuRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  });
  if (!user) return null;

  return (
    <>
      <div className="relative" ref={menuRef}>
        <button
          type="button"
          className="relative group cursor-pointer overflow-hidden"
          onClick={() => {
            setOpen(!open);
          }}
        >
          {user.personalInfo?.picture ? (
            <Avatar
              className="!size-9"
              src={"data:image/png;base64," + user.personalInfo.picture}
              alt="UserPicture"
            />
          ) : (
            <Avatar className="!size-9 !bg-sky-200">
              {user.personalInfo.fullName[0].toUpperCase()}
            </Avatar>
          )}
          <div
            className={cn(
              "absolute w-20 h-7 bg-white/10 rotate-45 backdrop-blur-xs transition-all duration-700",
              open
                ? "translate-x-14 -translate-y-11"
                : "group-hover:translate-x-14 group-hover:-translate-y-11"
            )}
          />
        </button>

        <div
          className={cn(
            "absolute top-10 border border-gray-50 shadow-md left-0 z-30 bg-white rounded-lg py-3 min-w-36 transition-all duration-500 ease-in-out before:content-none before:absolute before:-top-[5px] before:right-5 before:h-5 before:w-5 before:bg-white before:rotate-45",
            open
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible -translate-y-[20px]"
          )}
        >
          <ul className="space-y-2">
            <DropdownItem
              link
              href="/dashboard"
              icon={ICONS.Dashboard}
              label="داشبورد"
            />
            <hr className="text-gray-200" />
            <DropdownItem
              icon={ICONS.LogOut}
              label="خروج"
              onClick={handleLogout}
            />
          </ul>
        </div>
      </div>
    </>
  );
};

function DropdownItem({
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
    <li className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-all duration-300 ease-in-out cursor-pointer px-3 hover:bg-gray-100">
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
