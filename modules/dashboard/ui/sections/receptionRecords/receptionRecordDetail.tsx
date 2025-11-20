"use client";

import { useCallback, useState } from "react";
import { Tab, Tabs } from "@mui/material";

import { toPersianDigits, ToShamsiDate } from "@/lib/dateTimeHelper";

import { DialogUI } from "@/common/ui/dialogUI";
import { VirtualizedMuiTable } from "@/common/ui/table/muiTable/virtualizedMuiTable";
import { PopoverCol } from "@/common/ui/popoverCol";

import { useReceptionRecordsCtx } from "../../context/receptionRecord";

import {
  IPrescribeDrugs,
  IPrescribeLabs,
  ITextLaboratories,
  IVitalSign,
} from "@/modules/dashboard/services/models/IGetPatientReceptionRecordByReceptionIdResponse";
import { IColumn } from "@/common/ui/table/muiTable";

const TabTypes = {
  VitalSign: "vitalSign",
  TextLaboratories: "textLaboratories",
  PrescribeDrugs: "prescribeDrugs",
  PrescribeLabs: "prescribeLabs",
} as const;

type ITabKeys = (typeof TabTypes)[keyof typeof TabTypes];

type TabColumnsTypes = {
  [TabTypes.VitalSign]: IVitalSign;
  [TabTypes.TextLaboratories]: ITextLaboratories;
  [TabTypes.PrescribeDrugs]: IPrescribeDrugs;
  [TabTypes.PrescribeLabs]: IPrescribeLabs;
};

function getColumns<K extends ITabKeys>(key: K): IColumn<TabColumnsTypes[K]>[] {
  return columns[key];
}

const columns: { [K in ITabKeys]: IColumn<TabColumnsTypes[K]>[] } = {
  [TabTypes.VitalSign]: [
    {
      key: "vitalSignDate",
      dataIndex: "vitalSignDate",
      title: "تاریخ مراجعه",
      width: 110,
      render: (v: string) => ToShamsiDate(v),
    },
    {
      key: "createDate",
      dataIndex: "createDate",
      title: "تاریخ ثبت",
      width: 100,
      render: (v: string) => ToShamsiDate(v),
    },
    {
      title: "قد(cm)",
      key: "height",
      dataIndex: "height",
      width: 80,
      render: (v: number | null) => (v ? toPersianDigits(v) : "-"),
    },
    {
      title: "وزن(kg)",
      key: "weight",
      dataIndex: "weight",
      width: 80,
      render: (v: number | null) => (v ? toPersianDigits(v) : "-"),
    },
    {
      title: "قند خون(mg/dL)",
      key: "bloodGlucose",
      dataIndex: "bloodGlucose",
      width: 140,
      render: (v: number | null) => (v ? toPersianDigits(v) : "-"),
    },
    {
      title: "فشار خون(mmHg)",
      key: "bodyTemperature",
      dataIndex: "bodyTemperature",
      width: 140,
      render: (v: number | null) => (v ? toPersianDigits(v) : "-"),
    },
    {
      title: "ضربان قلب(bpm)",
      key: "pulse",
      dataIndex: "pulse",
      width: 150,
      render: (v: number | null) => (v ? toPersianDigits(v) : "-"),
    },
    {
      title: "تری‌گلیسیرید(mg/dL)",
      key: "triglyceride",
      dataIndex: "triglyceride",
      width: 120,
      render: (v: number | null) => (v ? toPersianDigits(v) : "-"),
    },
    {
      title: "نرخ تنفس(bpm)",
      key: "breathingRate",
      dataIndex: "breathingRate",
      width: 150,
      render: (v: number | null) => (v ? toPersianDigits(v) : "-"),
    },
    {
      title: "دور سر(cm)",
      key: "aroundTheHead",
      dataIndex: "aroundTheHead",
      width: 100,
      render: (v: number | null) => (v ? toPersianDigits(v) : "-"),
    },
    {
      title: "دور کمر(cm)",
      key: "waist",
      dataIndex: "waist",
      width: 110,
      render: (v: number | null) => (v ? toPersianDigits(v) : "-"),
    },
    {
      title: "bmi",
      key: "bmi",
      dataIndex: "bmi",
      width: 80,
      render: (v: number | null) => (v ? toPersianDigits(v) : "-"),
    },
    {
      title: "diasBP",
      key: "diasBP",
      dataIndex: "diasBP",
      width: 80,
      render: (v: number | null) => (v ? toPersianDigits(v) : "-"),
    },
    {
      title: "sysBP",
      key: "sysBP",
      dataIndex: "sysBP",
      width: 80,
      render: (v: number | null) => (v ? toPersianDigits(v) : "-"),
    },
    {
      title: "توضیحات",
      key: "comment",
      dataIndex: "comment",
      width: 120,
      render: (v: string | null) => (
        <PopoverCol title={!!v ? v : "-"} maxLengthValue={20} />
      ),
    },
  ],
  [TabTypes.TextLaboratories]: [
    {
      title: "عنوان",
      key: "title",
      dataIndex: "title",
    },
    {
      title: "مقادیر",
      key: "values",
      dataIndex: "values",
      render: (v) => (
        <PopoverCol
          title={
            v
              ? Object.entries(v)
                  .map(
                    ([key, value]) =>
                      `${key}: ${toPersianDigits(String(value))}`
                  )
                  .join("، ")
              : "-"
          }
          maxLengthValue={40}
        />
      ),
    },
  ],
  [TabTypes.PrescribeDrugs]: [
    {
      title: "عنوان ",
      key: "name",
      dataIndex: "name",
      render: (v) => (
        <PopoverCol title={v} maxLengthValue={50} className="text-center" />
      ),
    },
  ],
  [TabTypes.PrescribeLabs]: [
    {
      title: "عنوان ",
      key: "name",
      dataIndex: "name",
      render: (v) => <PopoverCol title={v} maxLengthValue={50} />,
    },
  ],
};

export const ReceptionRecordDetail = () => {
  const {
    states: { selectedRecord, receptionDetails },
    actions: { setSelectedRecord, setReceptionDetails },
  } = useReceptionRecordsCtx();
  const [currentTab, setCurrentTab] = useState<ITabKeys>(TabTypes.VitalSign);

  const handleClose = () => {
    setSelectedRecord(null);
    setReceptionDetails(null);
  };

  if (!selectedRecord) return null;

  const renderTable = useCallback(() => {
    if (!receptionDetails) return null;

    switch (currentTab) {
      case TabTypes.VitalSign: {
        const currentColumns = getColumns(TabTypes.VitalSign);

        return (
          <VirtualizedMuiTable
            rowKey="height"
            columns={currentColumns}
            data={
              receptionDetails.vitalSign ? [receptionDetails.vitalSign] : []
            }
            tableProps={{
              style: {
                tableLayout: "fixed",
              },
            }}
          />
        );
      }
      case TabTypes.TextLaboratories: {
        const currentColumns = getColumns(TabTypes.TextLaboratories);

        return (
          <VirtualizedMuiTable
            rowKey="title"
            columns={currentColumns}
            data={receptionDetails.textLaboratories}
          />
        );
      }
      case TabTypes.PrescribeDrugs: {
        const currentColumns = getColumns(TabTypes.PrescribeDrugs);

        return (
          <VirtualizedMuiTable
            rowKey="name"
            columns={currentColumns}
            data={receptionDetails.prescribeDrugs}
          />
        );
      }
      case TabTypes.PrescribeLabs: {
        const currentColumns = getColumns(TabTypes.PrescribeLabs);

        return (
          <VirtualizedMuiTable
            rowKey="name"
            columns={currentColumns}
            data={receptionDetails.prescribeLabs}
          />
        );
      }
    }
  }, [receptionDetails, currentTab]);

  return (
    <DialogUI
      open={!!selectedRecord}
      title={`خدمات انجام شده در تاریخ «${ToShamsiDate(
        selectedRecord.receptionDate
      )}»`}
      onClose={handleClose}
      maxWidth="lg"
    >
      <div className="space-y-3">
        <Tabs
          value={currentTab}
          onChange={(e, value) => setCurrentTab(value)}
          sx={{
            "& .MuiTabs-indicator": {
              display: "flex",
              justifyContent: "center",
              backgroundColor: "transparent",
            },
            "& .MuiTabs-indicatorSpan": {
              maxWidth: 40,
              width: "100%",
              backgroundColor: "#635ee7",
            },
          }}
          TabIndicatorProps={{
            children: <span className="MuiTabs-indicatorSpan" />,
          }}
          textColor="secondary"
        >
          <Tab label="علائم حیاتی" value={TabTypes.VitalSign} />
          <Tab label="آزمایشات" value={TabTypes.TextLaboratories} />
          <Tab label="دارو" value={TabTypes.PrescribeDrugs} />
          <Tab label="پاراکلینیک" value={TabTypes.PrescribeLabs} />
        </Tabs>

        <div className="w-full">{renderTable()}</div>
      </div>
    </DialogUI>
  );
};
