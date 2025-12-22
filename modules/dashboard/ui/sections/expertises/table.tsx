"use client";

import { useEffect } from "react";

import MuiTable from "@/common/ui/table/muiTable";

import { useExpertisesCtx } from "../../context/expertises";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetExpertisesResponse } from "@/modules/dashboard/services/models/IGetExpertisesResponse";

export const Table = () => {
  const {
    states: { isLoading, expertiseList, pageNumber, selectedExpertise },
    actions: { setPageNumber, setSelectedExpertise },
    handlers: { getExpertiseList },
  } = useExpertisesCtx();

  const columns: IColumn<IGetExpertisesResponse["list"][number]>[] = [
    {
      key: "name",
      dataIndex: "name",
      title: "عنوان",
    },
  ];

  useEffect(() => {
    getExpertiseList();
  }, [pageNumber]);

  return (
    <MuiTable
      rowKey="id"
      selectedRow={selectedExpertise}
      columns={columns}
      loading={isLoading}
      data={expertiseList?.list || []}
      pageNumber={expertiseList?.pagination.pageNumber}
      totalPages={expertiseList?.pagination.totalPages}
      totalCount={expertiseList?.pagination.totalCount}
      pageSize={expertiseList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedExpertise(r)}
    />
  );
};
