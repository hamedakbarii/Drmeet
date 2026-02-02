"use client";

import { useEffect, useState } from "react";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { getLicenseByCenterId } from "@/modules/dashboard/services";

import MuiTable from "@/common/ui/table/muiTable";

import { IGetLicenseByCenterIdResponse } from "@/modules/dashboard/services/models/IGetLicenseByCenterIdResponse";
import { IColumn } from "@/common/ui/table/muiTable";

interface LicenseFormProps {
  centerId: number;
}

type ILicenseItem = IGetLicenseByCenterIdResponse["list"][number];

export const LicenseForm = ({ centerId }: LicenseFormProps) => {
  const [licensesList, setLicensesList] =
    useState<IGetLicenseByCenterIdResponse | null>(null);
  const [pageNumber, setPageNumber] = useState(1);

  const { isPending: isLoading, onSubmit: getLicensesList } =
    useAbortableCall<IGetLicenseByCenterIdResponse | null>(
      async ({ signal }) => {
        const data = await getLicenseByCenterId(
          {
            CenterId: centerId,
            PageNumber: pageNumber,
            PageSize: 10,
          },
          { signal }
        );

        return data;
      },
      (data) => {
        if (!data) return;

        setLicensesList(data);
      }
    );

  useEffect(() => {
    getLicensesList();
  }, [pageNumber]);

  const columns: IColumn<ILicenseItem>[] = [
    {
      title: "عنوان",
      key: "name",
      dataIndex: "name",
      width: 140,
    },
  ];

  return (
    <MuiTable
      rowKey="id"
      loading={isLoading}
      columns={columns}
      data={licensesList?.list || []}
      pageNumber={licensesList?.pagination.pageNumber}
      totalPages={licensesList?.pagination.totalPages}
      totalCount={licensesList?.pagination.totalCount}
      pageSize={licensesList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
    />
  );
};
