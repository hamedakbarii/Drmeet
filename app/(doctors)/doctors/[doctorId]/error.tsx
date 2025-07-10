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
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="fixed w-full h-full flex flex-col items-center justify-center gap-2">
      <div className="flex items-center gap-3">
        <p className="text-2xl text-rose-600">دکتر با مشخصات ارسالی یافت نشد</p>
        <ICONS.ServerCrash className="size-10 text-rose-600" />
      </div>

      <ButtonUI
        color="primary"
        onClick={() => {
          router.back();
          reset();
        }}
      >
        برگشت
      </ButtonUI>
    </div>
  );
}
