"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { toPersianDigits, ToShamsiDate } from "@/lib/dateTimeHelper";

import { TooltipUI } from "@/common/ui/tooltipUI";
import MuiTable from "@/common/ui/table/muiTable";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useReceptionRecordsCtx } from "../../context/receptionRecord";

import { ICONS } from "@/constants/icons";
import { IColumn } from "@/common/ui/table/muiTable";
import { IGetPatientReceptionRecordResponse } from "@/modules/dashboard/services/models/IGetPatientReceptionRecordResponse";
import { ReceptionRecordDetail } from "./receptionRecordDetail";
import ReceptionDetailsModal from "./receptionDetailsModal";

export const Table = () => {
  const {
    states: { isLoading, receptionRecords, pageNumber, center },
    actions: { setPageNumber, setSelectedRecord },
    handlers: { getReceptionRecords, getReceptionRecordByReceptionId },
  } = useReceptionRecordsCtx();

  const [isShowReceptionDetailsModal, setIsShowReceptionDetailsModal] =
    useState(false);
  const [isShowRecordDetailsModal, setIsShowRecordDetailsModal] =
    useState(false);

  const closeReceptionDetailsModal = () => {
    setIsShowReceptionDetailsModal(false);
    setSelectedRecord(null);
  };

  const closeRecordDetailsModal = () => {
    setIsShowRecordDetailsModal(false);
    setSelectedRecord(null);
  };

  useEffect(() => {
    if (!center?.value) return;

    getReceptionRecords();
  }, [pageNumber, center]);

  const columns: IColumn<IGetPatientReceptionRecordResponse["list"][number]>[] =
    [
      {
        title: "کد پذیرش",
        key: "receptionCustomId",
        dataIndex: "receptionCustomId",
        width: 60,
        render: (v) => toPersianDigits(v),
      },
      {
        title: "پزشک معالج",
        key: "doctorName",
        dataIndex: "doctorName",
        width: 180,
      },
      {
        title: "نام مرکز",
        key: "centerName",
        dataIndex: "centerName",
        width: 180,
      },
      {
        title: "تاریخ پذیرش",
        key: "receptionDate",
        dataIndex: "receptionDate",
        width: 100,
        render: (v) => ToShamsiDate(v, "date-time"),
      },
      {
        title: "جزئیات پذیرش",
        key: "",
        dataIndex: "",
        width: 20,
        render: (_, row) => (
          <div className="flex items-center justify-center gap-3">
            <ButtonUI
              className="!min-w-fit !p-1 !bg-transparent !border-none !shadow-none"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsShowRecordDetailsModal(false);
                setIsShowReceptionDetailsModal(true);
                setSelectedRecord(row);
              }}
            >
              <TooltipUI title="مشاهده جزئیات پذیرش" placement="top">
                <ICONS.Eye className="size-5 text-[#5b61fa]/80 hover:text-[#5b61fa] transition-colors duration-300" />
              </TooltipUI>
            </ButtonUI>
          </div>
        ),
      },
      {
        title: "جزئیات پرونده",
        key: "receptionDetails",
        dataIndex: "receptionDetails",
        width: 20,
        render: (_, row) => (
          <div className="flex items-center justify-center gap-3">
            <ButtonUI
              className="!min-w-fit !p-1 !bg-transparent !border-none !shadow-none"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();

                setSelectedRecord(row);
                setIsShowReceptionDetailsModal(false);
                setIsShowRecordDetailsModal(true);

                getReceptionRecordByReceptionId({
                  receptionId: row.receptionId,
                  CenterId: center?.value,
                });
              }}
            >
              <TooltipUI title="مشاهده جزئیات پرونده" placement="top">
                <ICONS.Eye className="size-5 text-[#5b61fa]/80 hover:text-[#5b61fa] transition-colors duration-300" />
              </TooltipUI>
            </ButtonUI>
          </div>
        ),
      },
      {
        title: "نمایش نسخه",
        key: "receptionId",
        dataIndex: "receptionId",
        width: 60,
        render: (v: number) => (
          <div className="flex items-center justify-center gap-3">
            <Link
              href={`https://api.parsizteb.ir/Reception/${v}`}
              replace
              target="_blank"
              className="!min-w-fit !p-1 !bg-transparent !border-none !shadow-none"
            >
              <TooltipUI title="مشاهده نسخه" placement="top">
                <ICONS.Prescribe className="size-5 text-[#5b61fa]/80 hover:text-[#5b61fa] transition-colors duration-300" />
              </TooltipUI>
            </Link>
          </div>
        ),
      },
    ];

  return (
    <>
      <MuiTable
        rowKey="receptionId"
        loading={isLoading}
        columns={columns}
        data={receptionRecords?.list || []}
        pageNumber={receptionRecords?.pagination?.pageNumber}
        totalPages={receptionRecords?.pagination?.totalPages}
        totalCount={receptionRecords?.pagination?.totalCount}
        pageSize={receptionRecords?.pagination?.pageSize}
        onPaginationLoad={(pn) => setPageNumber(pn)}
      />

      {isShowRecordDetailsModal && (
        <ReceptionRecordDetail
          isShow={isShowRecordDetailsModal}
          onClose={closeRecordDetailsModal}
        />
      )}
      {isShowReceptionDetailsModal && (
        <ReceptionDetailsModal
          isShow={isShowReceptionDetailsModal}
          onClose={closeReceptionDetailsModal}
        />
      )}
    </>
  );
};
