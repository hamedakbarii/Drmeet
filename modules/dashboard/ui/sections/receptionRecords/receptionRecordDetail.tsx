"use client";

import { useCallback, useEffect, useState } from "react";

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
import { ITabChildren, TabUI } from "@/common/ui/tabUI";

enum TabTypes {
  VitalSign = "vitalSign",
  TextLaboratories = "textLaboratories",
  PrescribeDrugs = "prescribeDrugs",
  PrescribeLabs = "prescribeLabs",
}

const TabTypesLabel = {
  [TabTypes.VitalSign]: "علائم حیاتی",
  [TabTypes.TextLaboratories]: "آزمایشات",
  [TabTypes.PrescribeDrugs]: "دارو",
  [TabTypes.PrescribeLabs]: "پاراکلینیک",
} as const;

type ITabKeys = (typeof TabTypes)[keyof typeof TabTypes];
type ITabTypes = (typeof TabTypesLabel)[TabTypes];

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
                      `${key}: ${toPersianDigits(String(value))}`,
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

export const ReceptionRecordDetail = ({
  isShow,
  onClose,
}: {
  isShow: boolean;
  onClose: () => void;
}) => {
  const {
    states: { selectedRecord, receptionDetails },
    actions: { setSelectedRecord, setReceptionDetails },
  } = useReceptionRecordsCtx();
  const [currentTab, setCurrentTab] = useState<ITabKeys>(TabTypes.VitalSign);

  const handleClose = () => {
    setSelectedRecord(null);
    setReceptionDetails(null);
    onClose();
  };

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

  const tabs: ITabChildren<ITabTypes, TabTypes>[] = [
    {
      label: TabTypesLabel[TabTypes.VitalSign],
      value: TabTypes.VitalSign,
    },
    {
      label: TabTypesLabel[TabTypes.TextLaboratories],
      value: TabTypes.TextLaboratories,
    },
    {
      label: TabTypesLabel[TabTypes.PrescribeDrugs],
      value: TabTypes.PrescribeDrugs,
    },
    {
      label: TabTypesLabel[TabTypes.PrescribeLabs],
      value: TabTypes.PrescribeLabs,
    },
  ];

  if (!selectedRecord) return null;

  return (
    <DialogUI
      open={isShow}
      title={`خدمات انجام شده در تاریخ «${ToShamsiDate(
        selectedRecord.receptionDate,
      )}»`}
      onClose={handleClose}
      maxWidth="lg"
    >
      <div className="space-y-3 h-full">
        <TabUI
          value={currentTab}
          onChange={(e, value) => setCurrentTab(value)}
          tabs={tabs}
        />

        <div className="w-full">{renderTable()}</div>
      </div>
    </DialogUI>
  );
};
