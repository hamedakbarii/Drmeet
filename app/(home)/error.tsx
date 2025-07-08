"use client";

import { ButtonUI } from "@/components/ui/buttonUI";
import { useEffect } from "react";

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
      <p className="text-rose-600">مشکلی پیش آمده بعداٌ تلاش کنید</p>

      <ButtonUI color="primary" onClick={reset}>
        برگشت
      </ButtonUI>
    </div>
  );
}
