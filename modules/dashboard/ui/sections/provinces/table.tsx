"use client";

import { useEffect } from "react";

import MuiTable from "@/common/ui/table/muiTable";

import { useProvincesCtx } from "../../context/provinces";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetIranProvincesResponse } from "@/modules/dashboard/services/models/IGetIranProvincesResponse";

export const Table = () => {
  const {
    states: { isLoading, provincesList, pageNumber, selectedProvince },
    actions: { setPageNumber, setSelectedProvince },
    handlers: { getProvinces },
  } = useProvincesCtx();

  useEffect(() => {
    getProvinces();
  }, [pageNumber]);

  const columns: IColumn<IGetIranProvincesResponse["list"][number]>[] = [
    {
      key: "name",
      dataIndex: "name",
      title: "عنوان",
    },
  ];

  return (
    <MuiTable
      rowKey="id"
      selectedRow={selectedProvince}
      columns={columns}
      loading={isLoading}
      data={provincesList?.list || []}
      pageNumber={provincesList?.pagination.pageNumber}
      totalPages={provincesList?.pagination.totalPages}
      totalCount={provincesList?.pagination.totalCount}
      pageSize={provincesList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedProvince(r)}
    />
  );
};
