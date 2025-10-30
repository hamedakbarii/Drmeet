"use client";

import Link from "next/link";
import { useEffect } from "react";

import { ButtonUI } from "@/common/ui/buttonUI";

import { ICONS } from "@/constants/icons";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="fixed w-full h-full flex flex-col items-center justify-center gap-2">
      <div className="flex items-center gap-3">
        <p className="text-2xl text-rose-600">مشکلی پیش آمده بعداٌ تلاش کنید</p>
        <ICONS.ServerCrash className="size-10 text-rose-600" />
      </div>

      <Link href="/" prefetch={false}>
        <ButtonUI color="primary">برگشت</ButtonUI>
      </Link>
    </div>
  );
}
