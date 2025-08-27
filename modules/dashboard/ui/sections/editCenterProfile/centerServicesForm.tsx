"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { editCenterServices } from "@/modules/dashboard/services";
import { useAbortableSubmit } from "@/hooks/useAbortableSumbit";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useCenterServicesCtx } from "../../context/centerServices";
import { CenterServicesSection } from "../centerServices";

import { User } from "@/constants/enums/user";

export const CenterServicesForm = () => {
  const router = useRouter();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { isLoading, selectedServices },
    actions: { setIsLoading },
  } = useCenterServicesCtx();

  const { onSubmit } = useAbortableSubmit(
    async () => {
      try {
        if (!userInfo || userInfo.userType !== User.Center)
          return console.error(
            "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
          );

        if (selectedServices.length === 0) return;

        const res = await editCenterServices({
          centerId: userInfo.user.id,
          servicesAvailableId: selectedServices,
        });
        if (!res) return;

        const { message } = res;

        return message;
      } catch (error) {
        console.log("ERROR_IN_SUBMITTING_CENTER_SERVICES", error);
      }
    },
    (message) => {
      if (typeof message === "string") toast.success(message);
    },
    (error) => console.error(error),
    (isPending) => setIsLoading(isPending)
  );

  return (
    <div className="space-y-1 relative h-full pb-10">
      <div className="h-5/6">
        <CenterServicesSection />
      </div>
      <div className="absolute bottom-5 right-1/2 translate-1/2 flex justify-center items-center gap-2">
        <ButtonUI
          disabled={selectedServices.length === 0}
          loading={isLoading}
          type="button"
          color="secondary"
          className="!text-base !px-7 !py-1"
          onClick={() => onSubmit()}
        >
          ثبت
        </ButtonUI>
        <ButtonUI
          disabled={isLoading}
          color="error"
          onClick={() => router.back()}
          className="!text-base !px-5 !py-1"
        >
          برگشت
        </ButtonUI>
      </div>
    </div>
  );
};
