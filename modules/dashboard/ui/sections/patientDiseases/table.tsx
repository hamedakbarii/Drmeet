"use client";

import { useEffect } from "react";

import MuiTable from "@/common/ui/table/muiTable";

import { usePatientDiseasesCtx } from "../../context/patientDiseases";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetPatientDiseasesResponse } from "@/modules/dashboard/services/models/IGetPatientDiseasesResponse";

export const Table = () => {
  const {
    states: { isLoading, diseasesList, pageNumber },
    actions: { setPageNumber, setSelectedDisease },
    handlers: { getDiseaseList },
  } = usePatientDiseasesCtx();

  useEffect(() => {
    getDiseaseList();
  }, [pageNumber]);

  const columns: IColumn<IGetPatientDiseasesResponse["list"][number]>[] = [
    {
      key: "name",
      dataIndex: "name",
      title: "عنوان",
    },
  ];

  return (
    <MuiTable
      loading={isLoading}
      rowKey="id"
      columns={columns}
      data={diseasesList?.list || []}
      pageNumber={diseasesList?.pagination.pageNumber}
      totalPages={diseasesList?.pagination.totalPages}
      totalCount={diseasesList?.pagination.totalCount}
      pageSize={diseasesList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedDisease(r)}
    />
  );
};
