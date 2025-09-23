"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { editCenterSupplementalInsurances } from "@/modules/dashboard/services";
import { getUserDetail } from "@/common/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useEditCenterProfileCtx } from "../../context/editCenterProfile";
import { useInsurancesCtx } from "../../context/insurances";
import { Filter } from "../insurances/filter";
import { Table } from "../insurances/table";

import { User } from "@/constants/enums/user";

export const SupplementalInsuranceForm = () => {
  const router = useRouter();
  const { userInfo, dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const {
    states: { selectedInsurances },
    actions: { setSelectedInsurances },
    handlers: { getInsurancesList },
  } = useInsurancesCtx();
  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditCenterProfileCtx();

  const { onSubmit } = useAbortableCall(
    async ({ signal }) => {
      if (!userInfo || userInfo.userType !== User.Center)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      if (selectedInsurances.length === 0) return;

      const res = await editCenterSupplementalInsurances(
        {
          centerId: userInfo.user.id,
          contractedSupplementalInsurancesId: selectedInsurances,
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

  useEffect(() => {
    getInsurancesList({ reset: false, isBaseInsuranceForce: false });
  }, []);

  useEffect(() => {
    if (!userInfo || userInfo.userType !== User.Center) return;

    const { user } = userInfo;
    const centerServices =
      user.contractedSupplementalInsurances?.map((s) => s.id) || [];

    setSelectedInsurances(centerServices);
  }, []);

  return (
    <div className="space-y-1 relative h-full pb-10">
      <div className="h-5/6 space-y-2">
        <Filter
          className="sm:max-w-xs"
          showIsBaseInsuranceFilter={false}
          isSupplementInsurance={true}
        />
        <Table haveSelect />
      </div>
      <div className="absolute bottom-5 right-1/2 translate-1/2 flex justify-center items-center gap-2">
        <ButtonUI
          disabled={selectedInsurances.length === 0}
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
