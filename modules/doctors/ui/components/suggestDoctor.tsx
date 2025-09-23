"use client";

import { useState } from "react";

import { wait } from "@/lib/wait";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { ButtonUI } from "@/common/ui/buttonUI";
import { UnAuthorized } from "@/common/ui/unAuthorized";

interface SuggestDoctorProps {
  isAuthorized?: boolean;
}

export const SuggestDoctor = ({ isAuthorized }: SuggestDoctorProps) => {
  const [showLogInModal, setShowLogInModal] = useState(false);

  const { isPending, onSubmit: handleSuggestion } = useAbortableCall(
    async (isSuggest: boolean) => {
      if (!isAuthorized) return setShowLogInModal(true);

      // TODO: Add Suggest API when it's ready
      await wait(2000);
    }
  );

  return (
    <>
      <div className="rounded-xl px-14 py-10 bg-gray-100 text-center space-y-8">
        <p className="text-gray-600">
          آیا این پزشک را به دیگران پیشنهاد می دهید ؟
        </p>
        <span className="flex flex-row items-center justify-center gap-5">
          <ButtonUI
            disabled={isPending}
            onClick={() => handleSuggestion(true)}
            className="!bg-green-600 hover:!bg-green-500 disabled:!opacity-60 !shadow-none !rounded-lg !text-base !px-10 !py-2"
          >
            بله
          </ButtonUI>
          <ButtonUI
            disabled={isPending}
            onClick={() => handleSuggestion(false)}
            className="!bg-rose-600 hover:!bg-rose-500 disabled:!opacity-60 !shadow-none !rounded-lg !text-base !px-10 !py-2"
          >
            خیر
          </ButtonUI>
        </span>
      </div>

      {showLogInModal && (
        <UnAuthorized onClose={() => setShowLogInModal(false)} />
      )}
    </>
  );
};
