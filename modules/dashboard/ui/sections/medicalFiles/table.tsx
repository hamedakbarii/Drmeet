"use client";

import { useEffect } from "react";

import { ToShamsiDate } from "@/lib/dateTimeHelper";

import MuiTable from "@/common/ui/table/muiTable";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { FileIcon } from "@/common/ui/fileIcon";

import { useMedicalFilesCtx } from "../../context/medicalFiles";

import { ICONS } from "@/constants/icons";
import { IColumn } from "@/common/ui/table/muiTable";
import { IGetPatientMedicalFilesResponse } from "@/modules/dashboard/services/models/IGetPatientMedicalFilesResponse";
import { FileExtention } from "@/constants/enums";

export const Table = () => {
  const {
    states: { isLoading, medicalFiles, pageNumber, selectedRecord, center },
    actions: { setPageNumber, setSelectedRecord, setPreview },
    handlers: { getMedicalFiles },
  } = useMedicalFilesCtx();

  useEffect(() => {
    if (!center) return;

    getMedicalFiles();
  }, [pageNumber, center]);

  const columns: IColumn<IGetPatientMedicalFilesResponse["list"][number]>[] = [
    {
      title: "فایل",
      key: "fileExtension",
      dataIndex: "fileExtension",
      width: 120,
      render: (v: FileExtention) => (
        <div className="flex items-center justify-center">
          <FileIcon fileExtention={v} />
        </div>
      ),
    },
    {
      title: "نام مرکز",
      key: "centerName",
      dataIndex: "centerName",
      width: 140,
    },
    {
      title: "تاریخ ثبت",
      key: "createDate",
      dataIndex: "createDate",
      width: 140,
      render: (v) => ToShamsiDate(v, "date-time"),
    },
    {
      title: "نوع سند",
      key: "galleyImageTypeName",
      dataIndex: "galleyImageTypeName",
      width: 140,
      render: (v) => v ?? "-",
    },
    {
      title: "عملیات",
      key: "actions",
      dataIndex: "actions",
      width: 140,
      render: (_, row) => (
        <div className="flex items-center justify-center gap-3">
          <ButtonUI
            className="!min-w-fit !p-1 !bg-transparent !border-none !shadow-none"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();

              setSelectedRecord(row);
              setPreview(true);
            }}
          >
            <TooltipUI title="مشاهده" placement="top">
              <ICONS.Eye className="size-5 text-[#5b61fa]/80 hover:text-[#5b61fa] transition-colors duration-300" />
            </TooltipUI>
          </ButtonUI>
        </div>
      ),
    },
  ];

  return (
    <MuiTable
      rowKey="id"
      loading={isLoading}
      columns={columns}
      selectedRow={selectedRecord}
      data={medicalFiles?.list || []}
      pageNumber={medicalFiles?.pagination.pageNumber}
      totalPages={medicalFiles?.pagination.totalPages}
      totalCount={medicalFiles?.pagination.totalCount}
      pageSize={medicalFiles?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedRecord(r)}
    />
  );
};
