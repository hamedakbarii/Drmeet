"use client";

import Link from "next/link";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { UserButton } from "@/common/ui/userButton";
import { ICONS } from "@/constants/icons";

export const AuthButtons = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  return userInfo ? (
    <UserButton />
  ) : (
    <>
      <Link
        href="/login"
        className="size-8 ml-10 mt-4 rounded-full text-center bg-gray-300 text-white hover:text-primary/80 hover:bg-blue-100/80 border-primary flex justify-center items-center transition-colors ease-out duration-300"
      >
        <ICONS.User size={20} />
      </Link>
    </>
  );
};
