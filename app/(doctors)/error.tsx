"use client";

import { ButtonUI } from "@/components/ui/buttonUI";
import { ICONS } from "@/constants/icons";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="fixed w-full h-full flex flex-col gap-10 z-30 items-center justify-center">
      <div className="flex items-center gap-3">
        <p className="text-2xl text-rose-600">مشکلی پیش آمده بعداٌ تلاش کنید</p>
        <ICONS.ServerCrash className="size-10 text-rose-600" />
      </div>

      <ButtonUI
        color="primary"
        onClick={() => {
          reset();
          router.back();
        }}
        className="!text-lg"
      >
        برگشت
      </ButtonUI>
    </div>
  );
}
