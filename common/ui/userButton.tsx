"use client";

import { useEffect, useRef, useState } from "react";
import { Avatar } from "@mui/material";

import { cn } from "@/lib/cn";

import { useAppLocalStorageStore } from "../providers/localStorageStoreProvider";
import { useAppCookieStore } from "../providers/cookieStoreProvider";
import { DropdownItem } from "./dropdownItem";

import { ICONS } from "@/constants/icons";

export const UserButton = () => {
  const { user, dispatchUser } = useAppLocalStorageStore((s) => s);
  const { dispatchToken, dispatchUserType } = useAppCookieStore((s) => s);

  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const handleLogout = async () => {
    dispatchToken(null);
    dispatchUser(null);
    dispatchUserType(null);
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
              {(user?.personalInfo?.firstName[0] || "ا").toUpperCase()}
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
