"use client";

import Link from "next/link";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { UserButton } from "@/common/ui/userButton";

export const AuthButtons = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  return userInfo ? (
    <UserButton />
  ) : (
    <>
      <Link
        href="/login"
        className="w-full md:w-auto text-center px-5 py-1 text-primary hover:text-primary/80 border hover:bg-gray-100/80 border-primary hover:border-primary/80 rounded-lg transition-colors ease-out duration-300"
      >
        ورود
      </Link>
      <Link
        href="/register"
        className="w-full md:w-auto text-center px-5 py-1 bg-primary hover:bg-primary/80 text-gray-50 hover:text-gray-50/80 border border-primary hover:border-primary/80 rounded-lg transition-colors ease-out duration-300"
      >
        ثبت نام
      </Link>
    </>
  );
};
