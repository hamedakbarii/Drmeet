"use client";

import { useEffect } from "react";
import Image from "next/image";
import toast from "react-hot-toast";

import { toggleCenterInsuranceStatus } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ToggleButton } from "@/common/ui/toggleButton";
import { BadgeUI } from "@/common/ui/badgeUI";
import MuiTable from "@/common/ui/table/muiTable";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useCenterInsurancesCtx } from "../../../context/insurances";

import { ICenterInsuranceContracts } from "../../../context/insurances";
import { IColumn } from "@/common/ui/table/muiTable";
import { ICONS } from "@/constants/icons";
import { User } from "@/constants/enums";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const CenterTable = () => {
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: {
      isLoading,
      centerInsurancesList,
      pageNumber,
      selectedCenterInsurance,
    },
    actions: { setSelectedCenterInsurance, setPageNumber },
    handlers: { getInsurancesList },
  } = useCenterInsurancesCtx();

  const { onSubmit: handleToggle } = useAbortableCall(
    async (id: number, { signal }) => {
      if (
        !workPlace ||
        !workPlace.centerId ||
        !userInfo ||
        !userInfo.userRoles.some((r) => [User.Admin, User.Center].includes(r))
      )
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Admin/Center.)"
        );

      const { centerId } = workPlace;
      const res = await toggleCenterInsuranceStatus(
        {
          centerId,
          insurancesId: id,
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);

      getInsurancesList();
    }
  );

  const handlePageChange = (pageNumber: number, pageSize: number) => {
    setPageNumber(pageNumber);
  };

  const columns: IColumn<ICenterInsuranceContracts["list"][number]>[] = [
    {
      key: "picture",
      dataIndex: "picture",
      title: "تصویر",
      width: 80,
      render: (v: string | null, row) => (
        <div className="flex justify-center">
          {v ? (
            <div className="relative size-10 rounded-full overflow-hidden">
              <Image fill src={BASE_URL + v} alt={row.name} unoptimized />
            </div>
          ) : (
            <ICONS.NoImage className="text-gray-500" />
          )}
        </div>
      ),
    },
    {
      key: "name",
      dataIndex: "name",
      title: "عنوان",
    },
    {
      key: "isBaseInsurance",
      dataIndex: "isBaseInsurance",
      title: "نوع بیمه",
      width: 120,
      render: (v: boolean) => (
        <div className="flex justify-center">
          <BadgeUI
            label={v ? "پایه" : "تکمیلی"}
            varriant={v ? "success" : "primary"}
          />
        </div>
      ),
    },
    {
      key: "status",
      dataIndex: "status",
      title: "وضعیت",
      width: 250,
      render: (v: boolean, r) => (
        <div className="flex justify-center">
          <ToggleButton
            currentStatus={v}
            onToggle={async () => await handleToggle(r.id)}
          />
        </div>
      ),
    },
  ];

  useEffect(() => {
    getInsurancesList();
  }, [pageNumber]);

  useEffect(() => {}, [centerInsurancesList]);

  return (
    <MuiTable
      rowKey="id"
      selectedRow={selectedCenterInsurance}
      columns={columns}
      loading={isLoading}
      data={centerInsurancesList?.list || []}
      pageNumber={centerInsurancesList?.pagination.pageNumber}
      totalPages={centerInsurancesList?.pagination.totalPages}
      totalCount={centerInsurancesList?.pagination.totalCount}
      pageSize={centerInsurancesList?.pagination.pageSize}
      onPaginationLoad={handlePageChange}
      onClick={(r) => setSelectedCenterInsurance(r)}
    />
  );
};
