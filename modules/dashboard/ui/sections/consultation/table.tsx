"use client";

import { useEffect } from "react";

import MuiTable from "@/common/ui/table/muiTable";

import { useConsultationCtx } from "../../context/consultation";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetConsultationRequestsResponse } from "@/modules/dashboard/services/models/IGetConsultationRequestsResponse";

export const Table = () => {
  const {
    states: {
      isConsultationListLoading: isLoading,
      selectedConsultation,
      consultationList,
      pageNumber,
    },
    actions: { setPageNumber, setSelectedConsultation },
    handlers: { getConsultaionList },
  } = useConsultationCtx();

  useEffect(() => {
    getConsultaionList({});
  }, [pageNumber]);

  const columns: IColumn<IGetConsultationRequestsResponse["list"][number]>[] = [
    {
      title: "عنوان",
      key: "id",
      dataIndex: "id",
    },
  ];
  return (
    <MuiTable
      rowKey="id"
      selectedRow={selectedConsultation}
      columns={columns}
      loading={isLoading}
      data={consultationList?.list || []}
      pageNumber={consultationList?.pagination.pageNumber}
      totalPages={consultationList?.pagination.totalPages}
      totalCount={consultationList?.pagination.totalCount}
      pageSize={consultationList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedConsultation(r)}
    />
  );
};
