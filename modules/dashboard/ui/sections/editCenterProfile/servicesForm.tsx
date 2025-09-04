"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { editCenterServices } from "@/modules/dashboard/services";
import { getUserDetail } from "@/common/services";
import { useAbortableSubmit } from "@/hooks/useAbortableSumbit";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useAvailableServicesCtx } from "../../context/availableServices";
import { useEditCenterProfileCtx } from "../../context/editCenterProfile";
import { Filter } from "../availabelServices/filter";
import { Table } from "../availabelServices/table";

import { User } from "@/constants/enums/user";
import { Status } from "@/constants/enums/status";

export const ServicesForm = () => {
  const router = useRouter();
  const { userInfo, dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const {
    states: { selectedServices },
  } = useAvailableServicesCtx();
  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditCenterProfileCtx();

  const { onSubmit } = useAbortableSubmit(
    async ({ signal }: { signal?: AbortSignal }) => {
      if (!userInfo || userInfo.userType !== User.Center)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      if (selectedServices.length === 0) return;

      const res = await editCenterServices(
        {
          centerId: userInfo.user.id,
          servicesAvailableId: selectedServices,
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;
      const userDetail = await getUserDetail();
      if (!userDetail) return null;

      const { data } = userDetail;

      dispatchUserInfo(data);

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);
    },
    (error) => console.error(error),
    (isPending) => setIsLoading(isPending)
  );

  return (
    <div className="space-y-1 relative h-full pb-10">
      <div className="h-5/6 space-y-2">
        <Filter showStatus={false} />
        <Table haveSelect />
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
