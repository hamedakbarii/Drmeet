"use client";

import { DialogUI } from "@/common/ui/dialogUI";
import { VirtualizedMuiTable } from "@/common/ui/table/muiTable/virtualizedMuiTable";
import React, { useCallback, useEffect, useState } from "react";
import { useReceptionRecordsCtx } from "../../context/receptionRecord";
import { toPersianDigits, ToShamsiDate } from "@/lib/dateTimeHelper";
import { IColumn } from "@/common/ui/table/muiTable";
import { ITabChildren, TabUI } from "@/common/ui/tabUI";

const ReceptionDetailsModal = ({
  isShow,
  onClose,
}: {
  isShow: boolean;
  onClose: () => void;
}) => {
  enum TabTypes {
    Details = "details",
  }

  const TabTypesLabel = {
    [TabTypes.Details]: "جزئیات",
  } as const;

  type ITabKeys = (typeof TabTypes)[keyof typeof TabTypes];
  type ITabTypes = (typeof TabTypesLabel)[TabTypes];

  type IServiceRow = {
    servicesTitle: string;
    insuranceShare: number;
    patientShare: number;
  };

  type TabColumnsTypes = {
    [TabTypes.Details]: IServiceRow;
  };

  function getColumns<K extends ITabKeys>(
    key: K,
  ): IColumn<TabColumnsTypes[K]>[] {
    return columns[key];
  }

  const addThousandSeparator = (num: number): string => {
    const parts = num.toString().split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
  };

  const columns: { [K in ITabKeys]: IColumn<TabColumnsTypes[K]>[] } = {
    [TabTypes.Details]: [
      {
        title: "نام خدمت",
        key: "servicesTitle",
        dataIndex: "servicesTitle",
        width: 130,
      },
      {
        title: "سهم بیمه",
        key: "insuranceShare",
        dataIndex: "insuranceShare",
        width: 130,
        render: (v) => toPersianDigits(addThousandSeparator(v)),
      },
      {
        title: "سهم بیمار",
        key: "patientShare",
        dataIndex: "patientShare",
        width: 130,
        render: (v) => toPersianDigits(addThousandSeparator(v)),
      },
    ],
  };

  const {
    states: { selectedRecord },
    actions: { setSelectedRecord, setReceptionDetails },
  } = useReceptionRecordsCtx();
  const [currentTab, setCurrentTab] = useState<ITabKeys>(TabTypes.Details);

  const handleClose = () => {
    setSelectedRecord(null);
    setReceptionDetails(null);
    onClose();
  };

  const serviceRows =
    selectedRecord?.servicesTitle?.map((title: string) => ({
      servicesTitle: title,
      insuranceShare: selectedRecord.insuranceShare,
      patientShare: selectedRecord.patientShare,
    })) || [];

  const renderTable = useCallback(() => {
    const currentColumns = getColumns(TabTypes.Details);

    return (
      <VirtualizedMuiTable
        rowKey="servicesTitle"
        columns={currentColumns}
        data={serviceRows}
        tableProps={{
          style: {
            tableLayout: "fixed",
          },
        }}
      />
    );
  }, [currentTab, serviceRows]);

  const tabs: ITabChildren<ITabTypes, TabTypes>[] = [
    {
      label: TabTypesLabel[TabTypes.Details],
      value: TabTypes.Details,
    },
  ];

  // useEffect(() => {
  //   console.log("--selectedRecord:", selectedRecord);
  // }, [selectedRecord]);

  if (!selectedRecord) return null;

  return (
    <DialogUI
      open={isShow}
      title={`پذیرش های انجام شده در تاریخ «${ToShamsiDate(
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

export default ReceptionDetailsModal;
