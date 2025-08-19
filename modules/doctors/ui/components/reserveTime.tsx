"use client";

import { useState } from "react";
import Link from "next/link";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { UnAuthorized } from "@/common/ui/unAuthorized";

interface ReserveTimeProps {
  doctorId: string;
}

export const ReserveTime = ({ doctorId }: ReserveTimeProps) => {
  const user = useAppLocalStorageStore((s) => s.user);

  const [showLogInModal, setShowLogInModal] = useState(false);

  const handleReserveTime = () => {
    if (!user) return setShowLogInModal(true);
  };

  return (
    <>
      {user ? (
        <Link href={`/receive-turn/${doctorId}`} replace>
          <ButtonUI className="!bg-green-600 hover:!bg-green-500 !text-base !px-4 !py-2 !rounded-xl !mt-5">
            دریافت نوبت
          </ButtonUI>
        </Link>
      ) : (
        <ButtonUI
          onClick={handleReserveTime}
          className="!bg-green-600 hover:!bg-green-500 !text-base !px-4 !py-2 !rounded-xl !mt-5"
        >
          دریافت نوبت
        </ButtonUI>
      )}

      {showLogInModal && (
        <UnAuthorized onClose={() => setShowLogInModal(false)} />
      )}
    </>
  );
};
