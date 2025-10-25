"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import { ButtonUI } from "./buttonUI";
import { DialogUI } from "./dialogUI";

import { ICONS } from "@/constants/icons";

interface UnAuthorizedProps {
  onClose: () => void;
}

export const UnAuthorized = ({ onClose }: UnAuthorizedProps) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return (
    <DialogUI open onClose={onClose} maxWidth="xs">
      <div className="flex flex-col justify-center items-center gap-6 py-5">
        <p className="text-xl">ابتدا وارد حساب کاربری خود شوید</p>

        <Link
          href={`/login?redirectUrl=${pathname}?${searchParams.toString()}`}
        >
          <ButtonUI
            className="!w-fit !text-base !px-6 !py-1.5"
            color="primary"
            endIcon={<ICONS.AuthCheck />}
          >
            ورود
          </ButtonUI>
        </Link>
      </div>
    </DialogUI>
  );
};
