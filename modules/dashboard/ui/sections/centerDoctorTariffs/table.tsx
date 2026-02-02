"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";

import { toPersianDigits } from "@/lib/dateTimeHelper";
import { toggleDoctorTraiff } from "@/modules/dashboard/services";
import { AccessControl } from "@/lib/accessControl";

import { ToggleButton } from "@/common/ui/toggleButton";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import MuiTable from "@/common/ui/table/muiTable";

import { useCenterDoctorTariffsCtx } from "../../context/centerDoctorTariffs";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetDoctorTariffsResponse } from "@/modules/dashboard/services/models/IGetDoctorTariffsResponse";
import {
  DoctorServiceType,
  DoctorServiceTypeLabel,
  User,
} from "@/constants/enums";

export const Table = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { isLoading, tariffsList, pageNumber, selectedTariff },
    actions: { setSelectedTariff, setPageNumber },
    handlers: { getTariffs },
  } = useCenterDoctorTariffsCtx();

  const handleToggle = async (id: number, signal: AbortSignal) => {
    const { hasAccess, message } = AccessControl(
      [User.Center],
      userInfo?.userRoles
    );
    if (!hasAccess) {
      console.error(message);
      return;
    }

    if (!userInfo) return;

    const res = await toggleDoctorTraiff(
      {
        id,
        centerId: userInfo.user.personalInfo.customId,
      },
      { signal }
    );
    if (!res) return;

    toast.success(res.message);

    getTariffs();
  };

  useEffect(() => {
    getTariffs();
  }, [pageNumber]);

  const columns: IColumn<IGetDoctorTariffsResponse["list"][number]>[] = [
    {
      key: "doctorName",
      dataIndex: "doctorName",
      title: "پزشک",
    },
    {
      key: "serviceName",
      dataIndex: "serviceName",
      title: "خدمت",
    },
    {
      key: "doctorServiceType",
      dataIndex: "doctorServiceType",
      title: "نوع خدمت",
      render: (v: DoctorServiceType) => DoctorServiceTypeLabel[v],
    },
    {
      key: "price",
      dataIndex: "price",
      title: "مبلغ (ريال)",
      render: (v: number) => v.toLocaleString("fa-IR"),
    },
    {
      key: "percentagePayment",
      dataIndex: "percentagePayment",
      title: "درصد پرداخت",
      render: (v: number) => toPersianDigits(v),
    },
    {
      key: "isAvailable",
      dataIndex: "isAvailable",
      title: "وضعیت",
      render: (v: boolean, r) => (
        <div className="flex justify-center">
          <ToggleButton
            currentStatus={v}
            onToggle={(_, signal) => handleToggle(r.id, signal)}
          />
        </div>
      ),
    },
  ];

  return (
    <MuiTable
      rowKey="id"
      selectedRow={selectedTariff}
      columns={columns}
      loading={isLoading}
      data={tariffsList?.list || []}
      pageNumber={tariffsList?.pagination.pageNumber}
      totalPages={tariffsList?.pagination.totalPages}
      totalCount={tariffsList?.pagination.totalCount}
      pageSize={tariffsList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedTariff(r)}
    />
  );
};
