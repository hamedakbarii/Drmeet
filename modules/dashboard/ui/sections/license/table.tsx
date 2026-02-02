"use client";

import { useEffect } from "react";

import MuiTable from "@/common/ui/table/muiTable";

import { useLicenseCtx } from "../../context/license";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetLicensesResponse } from "@/modules/dashboard/services/models/IGetLicensesResponse";

export const Table = () => {
  const {
    states: { isLoading, licensesList, pageNumber, selectedLicense },
    actions: { setPageNumber, setSelectedLicense },
    handlers: { getLicensesList },
  } = useLicenseCtx();

  useEffect(() => {
    getLicensesList();
  }, [pageNumber]);

  const columns: IColumn<IGetLicensesResponse["list"][number]>[] = [
    {
      title: "نام",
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
      selectedRow={selectedLicense}
      data={licensesList?.list || []}
      pageNumber={licensesList?.pagination.pageNumber}
      totalPages={licensesList?.pagination.totalPages}
      totalCount={licensesList?.pagination.totalCount}
      pageSize={licensesList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedLicense(r)}
    />
  );
};
