"use client";

import { useEffect } from "react";

import MuiTable from "@/common/ui/table/muiTable";

import { useCitiesCtx } from "../../context/cities";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetIranProvincesResponse } from "@/modules/dashboard/services/models/IGetIranProvincesResponse";

export const Table = () => {
  const {
    states: { isLoading, citiesList, pageNumber, selectedCity },
    actions: { setPageNumber, setSelectedCity },
    handlers: { getCities },
  } = useCitiesCtx();

  useEffect(() => {
    getCities();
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
      selectedRow={selectedCity}
      columns={columns}
      loading={isLoading}
      data={citiesList?.list || []}
      pageNumber={citiesList?.pagination.pageNumber}
      totalPages={citiesList?.pagination.totalPages}
      totalCount={citiesList?.pagination.totalCount}
      pageSize={citiesList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedCity(r)}
    />
  );
};
