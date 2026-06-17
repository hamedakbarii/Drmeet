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
        className="size-8 rounded-full text-center bg-blue-400 text-white hover:text-primary/80 hover:bg-gray-100/80 border-primary hover:border-primary/80 flex justify-center items-center transition-colors ease-out duration-300"
      >
        <ICONS.User />
      </Link>
      {/* <Link
        href="/register"
        className="w-24 text-center px-5 py-1 bg-white text-blue-400 hover:bg-primary/80 hover:text-gray-50/80 border border-blue-400 hover:border-primary/80 rounded-lg transition-colors ease-out duration-300"
      >
        ثبت نام
      </Link> */}
    </>
  );
};
