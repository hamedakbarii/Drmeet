"use client";

import { useEffect, useState } from "react";

import { toPersianDigits, ToShamsiDate } from "@/lib/dateTimeHelper";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { getPatientVitalSigns } from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import MuiTable from "@/common/ui/table/muiTable";

import { useElectronicRecordCtx } from "../../context/electronic-record";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetPatientVitalSignsResponse } from "@/modules/dashboard/services/models/IGetPatientVitalSignsResponse";
import { User } from "@/constants/enums";

export const PatientVitalSignsTable = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { centerId, isSearching, isInitialLoading },
    actions: { setIsSearching },
  } = useElectronicRecordCtx();

  const [vitalSignsList, setVitalSignsList] =
    useState<IGetPatientVitalSignsResponse | null>(null);
  const [pageNumber, setPageNumber] = useState(1);

  const { isPending: isLoading, onSubmit: getVitalSignsList } =
    useAbortableCall<void>(async ({ signal }) => {
      if (!centerId) {
        console.warn("Center ID is not selected yet.");
        return;
      }

      if (!userInfo || !userInfo.userRoles.includes(User.Patient)) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Patient.)",
        );
        return;
      }

      const data = await getPatientVitalSigns(
        {
          centerId: centerId,
          PatientId: userInfo.user.personalInfo.customId,
          CenterRemoteId: centerId || undefined,
          PageNumber: isSearching ? 1 : pageNumber,
          PageSize: 10,
        },
        {
          signal,
        },
      );
      if (!data) return;

      setVitalSignsList(data);
      setIsSearching(false);
    });

  useEffect(() => {
    // اگر مرکز انتخاب نشده یا در حال بارگذاری اولیه است، درخواست نزن
    if (centerId === null || isInitialLoading) return;

    getVitalSignsList();
  }, [pageNumber, isSearching, centerId, isInitialLoading]); // اضافه کردن وابستگی‌ها

  const columns: IColumn<IGetPatientVitalSignsResponse["list"][number]>[] = [
    {
      key: "vitalSignDate",
      dataIndex: "vitalSignDate",
      title: "تاریخ مراجعه",
      render: (v: string) => ToShamsiDate(v),
    },
    {
      key: "createDate",
      dataIndex: "createDate",
      title: "تاریخ ثبت",
      render: (v: string) => ToShamsiDate(v),
    },
    {
      key: "doctorName",
      dataIndex: "doctorName",
      title: "نام پزشک",
    },
    {
      key: "Height",
      dataIndex: "Height",
      title: "قد(cm)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "Weight",
      dataIndex: "Weight",
      title: "وزن(kg)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "BMI",
      dataIndex: "BMI",
      title: "BMI",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "SysBP ",
      dataIndex: "SysBP ",
      title: "SysBP",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "DiasBP",
      dataIndex: "DiasBP",
      title: "DiasBP",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "Pulse",
      dataIndex: "Pulse",
      title: "ضربان قلب(bpm)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "BodyTemperature",
      dataIndex: "BodyTemperature",
      title: "دمای بدن(°C)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "BloodGlucose",
      dataIndex: "BloodGlucose",
      title: "قند خون(mg/dL)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "Triglyceride",
      dataIndex: "Triglyceride",
      title: "تری‌گلیسیرید(mg/dL)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "BreathingRate",
      dataIndex: "BreathingRate",
      title: "نرخ تنفس(beat/min)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "AroundTheHead",
      dataIndex: "AroundTheHead",
      title: "دور سر(cm)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
    {
      key: "Waist",
      dataIndex: "Waist",
      title: "دور کمر(cm)",
      render: (v: number) => (v ? toPersianDigits(v) : "-"),
    },
  ];

  return (
    <MuiTable
      loading={isLoading}
      rowKey="id"
      columns={columns}
      data={vitalSignsList?.list || []}
      pageNumber={vitalSignsList?.pagination.pageNumber}
      totalPages={vitalSignsList?.pagination.totalPages}
      totalCount={vitalSignsList?.pagination.totalCount}
      pageSize={vitalSignsList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
    />
  );
};
