"use client";

import { useEffect } from "react";
import Image from "next/image";

import { BadgeUI } from "@/common/ui/badgeUI";
import MuiTable from "@/common/ui/table/muiTable";

import {
  ICenterInsuranceContracts,
  useInsurancesCtx,
} from "../../context/insurances";

import { IColumn } from "@/common/ui/table/muiTable";
import { ICONS } from "@/constants/icons";

export const CenterTable = () => {
  const {
    states: { isLoading, centetInsuranceList },
    actions: { setSelectedInsurance, setPageNumber },
    handlers: { getInsurancesListByCenter },
  } = useInsurancesCtx();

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
              <Image fill src={"data:image/png;base64," + v} alt={row.name} />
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
      width: 140,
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
            varriant={v ? "success" : "secondary"}
          />
        </div>
      ),
    },
  ];

  useEffect(() => {
    getInsurancesListByCenter({});
  }, []);

  return (
    <MuiTable
      loading={isLoading}
      rowKey="id"
      columns={columns}
      data={centetInsuranceList?.list || []}
      pageNumber={centetInsuranceList?.pagination.pageNumber}
      totalPages={centetInsuranceList?.pagination.totalPages}
      totalCount={centetInsuranceList?.pagination.totalCount}
      pageSize={centetInsuranceList?.pagination.pageSize}
      onPaginationLoad={handlePageChange}
      onClick={(r) => setSelectedInsurance(r)}
    />
  );
};
